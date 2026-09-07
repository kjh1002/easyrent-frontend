import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

import iconAnalysis from '@img/pay/iconAnalysis.svg'
import iconAnalysisFail from '@img/pay/iconAnalysisFail.svg'
import iconCheckGreen from '@img/pay/iconCheckGreen.svg'
import iconCheckRed from '@img/pay/iconCheckRed.svg'
import '../../styles/payContract/ModalAnalysis.css'
import {
  analyzeContractFileAsync,
  FILE_TYPE_LABELS,
  deleteDraftRent,
} from '../../js/apis/contracts/contracts'
import { createContract, updateContract, getUploadUrl } from '../../js/apis/contract'
import { BANKS_BY_ID } from './3rd/banks'

export default function ModalAnalysis({ files = [], rentId, onRetry, draftData, redirectPath, isEditMode, contractId, pendingPatchBody, onUpdateComplete, reusableContractId, onContractCreated }) {
  const navigate = useNavigate()

  const [completedResults, setCompletedResults] = useState([])
  const [totalFiles, setTotalFiles] = useState(0)
  const [setupError, setSetupError] = useState(null)
  const [isCreatingContract, setIsCreatingContract] = useState(false)
  const [createdContractId, setCreatedContractId] = useState(null)
  // 신규 모드에서 mount 직후 생성된 PENDING 계약 ID
  const [pendingContractId, setPendingContractId] = useState(null)
  const pendingContractIdRef = useRef(null)
  // mount 당 1회 실행 보장. files prop 이 매 렌더마다 새 배열 ref 로 전달돼
  // useEffect 가 재실행되어 createContract 가 중복 호출되는 것을 방지.
  const hasStartedRef = useRef(false)
  // 진짜 unmount 에서만 false. files 참조 변경으로 effect 가 재실행돼도 분석 결과 수신은 유지돼야
  // 하므로, 클로저 변수 대신 컴포넌트 생명주기에 묶인 ref 로 stale 콜백을 판별한다.
  const isMountedRef = useRef(true)

  useEffect(() => {
    isMountedRef.current = true
    return () => { isMountedRef.current = false }
  }, [])

  const isComplete = totalFiles > 0 && completedResults.length === totalFiles
  const hasFailed = completedResults.some(r => r.status === 'fail')

  // 신규 생성 모드: draftData + rentId 있고 isEditMode 아님
  const isNewMode = !isEditMode && !!draftData && !!rentId

  useEffect(() => {
    if (files.length === 0) return
    if (hasStartedRef.current) return
    hasStartedRef.current = true

    setTotalFiles(files.length)
    setCompletedResults([])

    const run = async () => {
      let analyzeContractId = isEditMode ? contractId : null

      if (isNewMode) {
        // 1) 모달이 뜬 즉시 파일 업로드 + 계약 생성 (status=PENDING)
        //    → 사용자가 이탈/잠금하더라도 데이터는 살아남음
        //    재시도(다시 시도)로 다시 들어온 경우엔 이미 만들어둔 계약을 재사용해서
        //    파일만 교체한다. (재시도마다 계약 레코드가 쌓이는 문제 방지)
        try {
          const created = reusableContractId
            ? await uploadFilesAndReuseContract(reusableContractId)
            : await uploadFilesAndCreateNewContract()
          if (!isMountedRef.current) return
          analyzeContractId = created.contractId
          pendingContractIdRef.current = created.contractId
          setPendingContractId(created.contractId)
          if (!reusableContractId) onContractCreated?.(created.contractId)
        } catch (err) {
          if (!isMountedRef.current) return
          if (import.meta.env.DEV) console.error('계약 사전 생성 실패:', err)
          setSetupError('계약 등록 중 오류가 발생했어요. 다시 시도해주세요.')
          return
        }
      }

      if (isEditMode && contractId) {
        // 수정 모드: 분석 '전에' 파일 교체 PATCH 를 먼저 보낸다.
        //   PATCH 가 재검증 상태(DRAFT/PENDING)로 초기화하고 lastAnalysisRequestedAt 을 갱신하므로,
        //   그 이후 큐잉된 이 분석의 결과만 계약에 반영된다.
        //   (분석 후에 PATCH 하면 방금 나온 AI 검수결과(AUTO_PASSED)가 PENDING 으로 덮여 유실됨)
        try {
          await uploadFilesAndPatchContract()
          if (!isMountedRef.current) return
        } catch (err) {
          if (!isMountedRef.current) return
          if (import.meta.env.DEV) console.error('계약 수정 실패:', err)
          setSetupError('계약 수정 중 오류가 발생했어요. 다시 시도해주세요.')
          return
        }
      }

      // 2) 분석 잡 enqueue + 폴링. contractId 전달 시 워커가 분석 결과로 상태를 전이
      files.forEach((file) => {
        analyzeContractFileAsync(file.file, file.type, {
          contractId: analyzeContractId,
        })
          .then((result) => {
            if (!isMountedRef.current) return
            setCompletedResults((prev) => [
              ...prev,
              {
                fileType: result.fileType,
                fileName: result.fileName,
                status: result.success ? 'success' : 'fail',
                failReason: result.failReason,
              }
            ])
          })
          .catch(() => {
            if (!isMountedRef.current) return
            setCompletedResults((prev) => [
              ...prev,
              {
                fileType: file.type,
                fileName: file.file.name,
                status: 'fail',
                failReason: '네트워크 오류가 발생했습니다',
              }
            ])
          })
      })
    }

    run()

    // 신규 모드는 contract 가 이미 영속화돼 있어 이탈해도 안전. 분석은 백그라운드에서 계속.
    // unmount 판별은 isMountedRef 가 담당하므로 여기서는 cleanup 이 필요 없다.
  }, [files])

  const firstFailReason = completedResults.find(r => r.status === 'fail')?.failReason

  /** 파일들을 스토리지에 업로드하고 type 별 fileUrl 맵을 만든다. (생성/재시도 공용) */
  const uploadFilesToStorage = async () => {
    const uploadedFileUrls = []
    for (const fileData of files) {
      const { uploadUrl, fileUrl } = await getUploadUrl(fileData.file.name)
      const response = await fetch(uploadUrl, {
        method: 'PUT',
        body: fileData.file,
        headers: { 'Content-Type': fileData.file.type },
      })
      if (!response.ok) throw new Error('파일 업로드에 실패했습니다.')
      uploadedFileUrls.push(fileUrl)
    }

    const fileUrlMap = {}
    files.forEach((fileData, index) => {
      const url = uploadedFileUrls[index]
      if (!url) return
      if (fileData.type === 'lease' && !fileUrlMap.contractFileUrl) {
        fileUrlMap.contractFileUrl = url
      } else if (fileData.type === 'extension' && !fileUrlMap.extensionFileUrl) {
        fileUrlMap.extensionFileUrl = url
      } else if (fileData.type === 'business' && !fileUrlMap.businessFileUrl) {
        fileUrlMap.businessFileUrl = url
      }
    })
    return fileUrlMap
  }

  /**
   * 재시도 모드: 이미 만들어둔 PENDING 계약에 새 파일만 붙여 재분석한다.
   * 신규 생성을 하지 않으므로 재시도할 때마다 계약 레코드가 쌓이지 않는다.
   */
  const uploadFilesAndReuseContract = async (existingId) => {
    setIsCreatingContract(true)
    try {
      const fileUrlMap = await uploadFilesToStorage()
      await updateContract(existingId, {
        contractFileUrl: fileUrlMap.contractFileUrl || undefined,
        extensionFileUrl: fileUrlMap.extensionFileUrl || undefined,
        businessFileUrl: fileUrlMap.businessFileUrl || undefined,
      })
      return { contractId: existingId }
    } finally {
      setIsCreatingContract(false)
    }
  }

  /** 신규 모드: 파일 업로드 + 신규 contract 생성 (status=PENDING). 분석 결과와 무관하게 즉시 수행. */
  const uploadFilesAndCreateNewContract = async () => {
    setIsCreatingContract(true)
    try {
      const uploadedFileUrls = []
      for (const fileData of files) {
        const { uploadUrl, fileUrl } = await getUploadUrl(fileData.file.name)
        const response = await fetch(uploadUrl, {
          method: 'PUT',
          body: fileData.file,
          headers: { 'Content-Type': fileData.file.type },
        })
        if (!response.ok) throw new Error('파일 업로드에 실패했습니다.')
        uploadedFileUrls.push(fileUrl)
      }

      const fileUrlMap = {}
      files.forEach((fileData, index) => {
        const url = uploadedFileUrls[index]
        if (!url) return
        if (fileData.type === 'lease' && !fileUrlMap.contractFileUrl) {
          fileUrlMap.contractFileUrl = url
        } else if (fileData.type === 'extension' && !fileUrlMap.extensionFileUrl) {
          fileUrlMap.extensionFileUrl = url
        } else if (fileData.type === 'business' && !fileUrlMap.businessFileUrl) {
          fileUrlMap.businessFileUrl = url
        }
      })

      const contractData = {
        tenantName: draftData.firstData?.name || '',
        landlordName: draftData.thirdData?.nameData?.lessorName || '',
        landlordBankName: BANKS_BY_ID[draftData.thirdData?.bankData?.selectedBank]?.label || '',
        landlordAccountNumber: draftData.thirdData?.bankData?.accountNumber || '',
        landlordDepositorName: draftData.thirdData?.nameData?.depositorName || draftData.thirdData?.nameData?.lessorName || '',
        propertyAddress: draftData.secondData?.addressSelection?.address?.title || '',
        propertyAddressDetail: draftData.secondData?.addressSelection?.addressDetail || '',
        propertyAddressAlias: draftData.secondData?.addressSelection?.alias || '',
        isCorporate: draftData.thirdData?.nameData?.isCorporation || false,
        rentAmount: draftData.fourthData?.isAmountDifferent && draftData.fourthData?.contractRent
          ? parseInt(draftData.fourthData.contractRent.replace(/,/g, '') || '0')
          : parseInt(draftData.firstData?.rent?.replace(/,/g, '') || '0'),
        managementFee: draftData.firstData?.hasManagementFee ? parseInt(draftData.firstData?.managementFee?.replace(/,/g, '') || '0') : 0,
        contractRentAmount: draftData.fourthData?.contractRent ? parseInt(draftData.fourthData?.contractRent?.replace(/,/g, '') || '0') : null,
        isExtended: draftData.fourthData?.isContractExtended || false,
        paymentType: draftData.secondData?.dateSelection?.autoDay ? 'RECURRING' : 'ONE_TIME',
        paymentDay: draftData.secondData?.dateSelection?.autoDay || null,
        oneTimePaymentDate: draftData.secondData?.dateSelection?.manualDate || null,
        contractFileUrl: fileUrlMap.contractFileUrl || '',
        extensionFileUrl: fileUrlMap.extensionFileUrl || null,
        businessFileUrl: fileUrlMap.businessFileUrl || null,
      }

      const result = await createContract(contractData)
      try { await deleteDraftRent(rentId) } catch (_) {}
      return { contractId: result.id }
    } finally {
      setIsCreatingContract(false)
    }
  }

  /**
   * 수정 모드: 파일 업로드 + 계약 PATCH. 분석 '전에' 호출해 재검증 상태를 초기화한다.
   * statusOverride 는 사용자가 명시적으로 요청한 전이에만 쓴다(직접 검수 요청 → REVIEW_PENDING).
   * 검수 결과(REGISTERED/REVIEW_PENDING + reviewStage)는 백엔드 워커가 단독으로 결정한다.
   */
  const uploadFilesAndPatchContract = async (statusOverride) => {
    try {
      setIsCreatingContract(true)
      const uploadedFileUrls = []
      for (const fileData of files) {
        const { uploadUrl, fileUrl } = await getUploadUrl(fileData.file.name)
        const response = await fetch(uploadUrl, {
          method: 'PUT',
          body: fileData.file,
          headers: { 'Content-Type': fileData.file.type },
        })
        if (!response.ok) throw new Error('파일 업로드에 실패했습니다.')
        uploadedFileUrls.push(fileUrl)
      }

      const fileUrlMap = {}
      files.forEach((fileData, index) => {
        const url = uploadedFileUrls[index]
        if (!url) return
        if (fileData.type === 'lease' && !fileUrlMap.contractFileUrl) {
          fileUrlMap.contractFileUrl = url
        } else if (fileData.type === 'extension' && !fileUrlMap.extensionFileUrl) {
          fileUrlMap.extensionFileUrl = url
        } else if (fileData.type === 'business' && !fileUrlMap.businessFileUrl) {
          fileUrlMap.businessFileUrl = url
        }
      })

      const mergedBody = {
        ...(pendingPatchBody || {}),
        contractFileUrl: fileUrlMap.contractFileUrl ?? pendingPatchBody?.contractFileUrl,
        extensionFileUrl: fileUrlMap.extensionFileUrl ?? pendingPatchBody?.extensionFileUrl,
        businessFileUrl: fileUrlMap.businessFileUrl ?? pendingPatchBody?.businessFileUrl,
        ...(statusOverride ? { status: statusOverride } : {}),
      }
      const body = Object.fromEntries(
        Object.entries(mergedBody).filter(([, v]) => v !== undefined && v !== '')
      )
      await updateContract(contractId, body)
      if (rentId) {
        try { await deleteDraftRent(rentId) } catch (_) {}
      }
    } finally {
      setIsCreatingContract(false)
    }
  }

  // 분석 완료 시 처리: 신규 모드는 단순 navigate, 수정 모드는 PATCH 호출
  useEffect(() => {
    if (!isComplete || hasFailed || createdContractId) return

    if (isNewMode) {
      const id = pendingContractIdRef.current
      if (!id) return
      setCreatedContractId(id)
      setTimeout(() => {
        if (redirectPath === '/pay/contract/detail') {
          navigate(`/pay/contract/detail/${id}`)
        } else {
          navigate(redirectPath || `/pay/contract/detail/${id}`)
        }
      }, 1000)
      return
    }

    // 수정 모드: PATCH 는 분석 전에 이미 보냈으므로 여기서는 이동만 한다.
    if (isEditMode && !isCreatingContract) {
      onUpdateComplete?.()
    }
  }, [isComplete, hasFailed, isCreatingContract, createdContractId])

  // 실패 후 "직접 검수 요청": DRAFT/REGISTERED → REVIEW_PENDING 전이 후 detail 로 이동
  const handleManualRequest = async () => {
    if (!files?.length) return

    if (isNewMode) {
      const id = pendingContractIdRef.current
      if (!id) {
        alert('계약 등록이 완료되지 않았어요. 잠시 후 다시 시도해주세요.')
        return
      }
      try {
        await updateContract(id, { status: 'REVIEW_PENDING' })
      } catch (err) {
        if (import.meta.env.DEV) console.error('수동 검수 요청 실패:', err)
        alert('수동 검수 요청 중 오류가 발생했습니다. 다시 시도해주세요.')
        return
      }
      navigate(`/pay/contract/detail/${id}`)
      return
    }

    if (isEditMode && contractId) {
      // 파일 교체 PATCH 는 분석 전에 이미 완료됐으므로 상태 전이만 요청한다.
      try {
        await updateContract(contractId, { status: 'REVIEW_PENDING' })
      } catch (err) {
        if (import.meta.env.DEV) console.error('수동 검수 요청 실패:', err)
        alert('수동 검수 요청 중 오류가 발생했습니다. 다시 시도해주세요.')
        return
      }
      onUpdateComplete?.()
    }
  }

  const handleRetry = () => {
    onRetry?.()
  }

  return (
    <>
      <div className='payContract-overlay'></div>
      <div className='payContract-modalAnalysis'>
        <div className='modalAnalysis-title'>
          <img
            className='title-icon'
            src={hasFailed || setupError ? iconAnalysisFail : iconAnalysis}
            alt=""
          />
          <p className='title-name'>
            {setupError ? '계약 등록을 완료하지 못했어요' : hasFailed
              ? '문서 검증에 실패했어요'
              : 'AI가 첨부 파일을 분석 중이에요'}
          </p>
          <p className='title-desciption'>
            {setupError || (hasFailed ? firstFailReason : '잠시만 기다려 주세요')}
          </p>
        </div>
        <div className='modalAnalysis-content'>
          {files.map((file, index) => {
            const result = setupError
              ? { status: 'fail' }
              : completedResults.find(r => r.fileType === file.type)
            return (
              <div
                key={index}
                className={`content-status ${result?.status === 'fail' ? 'fail' : ''} ${!result ? 'pending' : ''}`}
              >
                {result ? (
                  <img
                    className='status-icon'
                    src={result.status === 'success' ? iconCheckGreen : iconCheckRed}
                    alt=""
                  />
                ) : (
                  <div className='status-spinner' />
                )}
                <p className='status-text'>{FILE_TYPE_LABELS[file.type] || file.file.name}</p>
              </div>
            )
          })}
        </div>
        {(setupError || (isComplete && hasFailed)) && (
          <div className='modalAnalysis-button'>
            {!setupError && <button
              className='button-top'
              onClick={handleManualRequest}
              disabled={isCreatingContract}
            >
              <div className='button-title'>직접 검수 요청</div>
              <div className='button-desciption'>
                {isCreatingContract ? '등록 중...' : '최대 1일 소요'}
              </div>
            </button>}
            <button className='button-bottom' onClick={handleRetry} disabled={isCreatingContract}>
              다시 시도
            </button>
          </div>
        )}
      </div>
    </>
  )
}
