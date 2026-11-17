import { useState, useRef, useCallback, useEffect } from 'react'
import { useNavigate, useParams, useLocation } from 'react-router-dom'
import iconBack from '@img/signUp/iconBack.svg'

import '../styles/payContract/PayContract.css'
import SetFirst from '../components/payContract/SetFirst';
import SetSecond from '../components/payContract/SetSecond';
import SetThird from '../components/payContract/SetThird';
import SetFourth from '../components/payContract/4th/SetFourth';
import SetFifth from '../components/payContract/5th/SetFifth';
import { slideTransition } from '../js/funtions/animation/slideTransition'
import ModalContinue from '../components/payContract/ModalContinue';
import ModalAccountConfirm from '../components/payContract/3rd/ModalAccountConfirm';
import { getDraftRent, createNewRent, saveRentStep, deleteDraftRent, getRentById, FILE_TYPE_LABELS } from '../js/apis/contracts/contracts';
import { updateContract, getUploadUrl } from '../js/apis/contract';
import { getDisplayName } from '../js/apis/user/info';
import ModalAnalysis from '../components/payContract/ModalAnalysis';
import { BANKS_BY_ID } from '../components/payContract/3rd/banks';

const STEPS = ['first', 'second', 'third', 'fourth', 'fifth']

const INITIAL_FIRST_DATA = { name: '', rent: '', hasManagementFee: false, managementFee: '' }
const INITIAL_SECOND_DATA = { dateSelection: { autoDay: null, manualDate: null }, addressSelection: { address: null, alias: null } }
const INITIAL_THIRD_DATA = { nameData: { lessorName: '', depositorName: '', isCorporation: false, isDifferentDepositor: false }, bankData: { selectedBank: null, accountNumber: '' } }
const INITIAL_FOURTH_DATA = { isAmountDifferent: null, contractRent: '', isContractExtended: null }
const INITIAL_FIFTH_DATA = { leaseFiles: [], extensionFiles: [], businessFiles: [] }

export default function PayContract() {
  const { contractId } = useParams()
  const location = useLocation()
  const isEditMode = !!contractId
  const redirectPath = location.state?.redirectPath || null

  const [step, setStep] = useState(0)
  const [stepValidity, setStepValidity] = useState({})
  const [isAnimating, setIsAnimating] = useState(false)
  const [isCorporation, setIsCorporation] = useState(false)

  // 각 단계별 데이터 상태
  const [firstData, setFirstData] = useState(INITIAL_FIRST_DATA)
  const [secondData, setSecondData] = useState(INITIAL_SECOND_DATA)
  const [thirdData, setThirdData] = useState(INITIAL_THIRD_DATA)
  const [fourthData, setFourthData] = useState(INITIAL_FOURTH_DATA)
  const [fifthData, setFifthData] = useState(INITIAL_FIFTH_DATA)

  // API 관련 상태
  const [rentId, setRentId] = useState(null)
  const [showContinueModal, setShowContinueModal] = useState(false)
  const [showAccountConfirm, setShowAccountConfirm] = useState(false)
  const [showAnalysisModal, setShowAnalysisModal] = useState(false)
  const [draftData, setDraftData] = useState(null)
  /** 수정 모드: 기존 계약서 저장 경로 (완료 시 PATCH에 사용, 분석 모달 스킵) */
  const [existingContractFileUrl, setExistingContractFileUrl] = useState(null)
  /** 수정 모드: 로드 시점 스냅샷 (변경된 필드만 PATCH하기 위한 비교 기준) */
  const [initialEditData, setInitialEditData] = useState(null)
  /** 수정 모드 + 파일 변경 시: 재검증 모달에서 업데이트 완료 시 사용할 non-file patchBody */
  const [pendingPatchBody, setPendingPatchBody] = useState(null)
  // 신규 등록 중 생성된 PENDING 계약 ID. '다시 시도' 시 이 계약을 재사용해
  // 파일만 교체하므로 재시도할 때마다 계약 레코드가 새로 쌓이지 않는다.
  const [createdContractId, setCreatedContractId] = useState(null)

  const contentRef = useRef(null)
  const navigate = useNavigate()

  const initNewRent = async () => {
    try {
      const newRent = await createNewRent()
      if (newRent?.id) setRentId(newRent.id)
    } catch (e) {
      console.error('새 월세 생성 실패:', e)
    }
  }

  // 페이지 진입 시 데이터 로드
  useEffect(() => {
    const initializeData = async () => {
      if (isEditMode) {
        // 수정 모드: 서버에서 기존 데이터 가져오기
        try {
          const existingData = await getRentById(contractId)
          setRentId(contractId)
          const fd = existingData.firstData || INITIAL_FIRST_DATA
          const sd = existingData.secondData || INITIAL_SECOND_DATA
          const td = existingData.thirdData || INITIAL_THIRD_DATA
          const fourth = existingData.fourthData || INITIAL_FOURTH_DATA
          setFirstData(fd)
          setSecondData(sd)
          setThirdData(td)
          setFourthData(fourth)
          setFifthData(existingData.fifthData || INITIAL_FIFTH_DATA)
          setIsCorporation(td?.nameData?.isCorporation || false)
          const fileUrl = existingData.existingContractFileUrl || null
          setExistingContractFileUrl(fileUrl)
          setInitialEditData({
            firstData: { ...fd, rent: fd.rent ?? '', managementFee: fd.managementFee ?? '' },
            secondData: JSON.parse(JSON.stringify(sd)),
            thirdData: JSON.parse(JSON.stringify(td)),
            fourthData: JSON.parse(JSON.stringify(fourth)),
            existingContractFileUrl: fileUrl,
          })
        } catch (e) {
          console.error('데이터 조회 실패:', e)
        }
      } else {
        // 먼저 localStorage에서 수정 중인 계약 확인
        const isEditPath = location.pathname.includes('/edit/')
        const editingContractStr = localStorage.getItem('editingContract')
        if (editingContractStr && isEditPath) {
          const editingContract = JSON.parse(editingContractStr)

          // localStorage 데이터 제거
          localStorage.removeItem('editingContract')

          // 기존 draft가 있으면 먼저 삭제
          try {
            const existingDraft = await getDraftRent()
            if (existingDraft) {
              await deleteDraftRent(existingDraft.id)
            }
          } catch (err) {
            console.log('기존 draft 삭제 중 에러:', err)
          }

          // 새로운 draft 생성
          const newRent = await createNewRent()
          setRentId(newRent.id)

          // 폼에 데이터 즉시 채우기 (fifthData 포함!)
          setFirstData(editingContract.firstData)
          setSecondData(editingContract.secondData)
          setThirdData(editingContract.thirdData)
          setFourthData(editingContract.fourthData)
          setFifthData(editingContract.fifthData || INITIAL_FIFTH_DATA)
          setIsCorporation(editingContract.thirdData?.nameData?.isCorporation || false)

          // 팝업 표시 안 함
          return
        } else if (editingContractStr) {
          // 수정 모드가 아닌데 editingContract가 남아있으면 삭제
          localStorage.removeItem('editingContract')
        }

        // localStorage에 없으면 기존 draft 로직 실행
        const draft = await getDraftRent()
        if (draft) {
          setDraftData(draft)
          setShowContinueModal(true)
        } else {
          await initNewRent()
          try {
            const { displayName } = await getDisplayName()
            setFirstData(prev => ({ ...prev, name: displayName || prev.name }))
          } catch (_) {
            // 마이페이지 통장 표시 이름 없으면 빈 값 유지
          }
        }
      }
    }
    initializeData()
  }, [contractId, isEditMode])

  // 수정 모드: 컴포넌트 unmount 시 draft 정리 (뒤로가기 등으로 이탈 시 잔여 draft 방지)
  useEffect(() => {
    return () => {
      if (isEditMode) {
        deleteDraftRent().catch(() => {})
      }
    }
  }, [isEditMode])

  // 모달에서 "아니요" 클릭 - 새로 작성
  const handleModalNo = async () => {
    try {
      if (draftData?.id) await deleteDraftRent(draftData.id)
      await initNewRent()
      try {
        const { displayName } = await getDisplayName()
        setFirstData({ ...INITIAL_FIRST_DATA, name: displayName || '' })
      } catch (_) {
        setFirstData(INITIAL_FIRST_DATA)
      }
    } catch (e) {
      console.error('초안 삭제 실패:', e)
    }
    setShowContinueModal(false)
    setDraftData(null)
  }

  // 모달에서 "네" 클릭 - 이어서 작성
  const handleModalYes = () => {
    if (draftData) {
      setRentId(draftData.id)
      setFirstData(draftData.firstData)
      setSecondData(draftData.secondData)
      setThirdData(draftData.thirdData)
      setFourthData(draftData.fourthData)
      setFifthData(draftData.fifthData)
      setIsCorporation(draftData.thirdData?.nameData?.isCorporation || false)
      // 입력이 필요한 단계로 이동 (currentStep + 1)
      setStep(draftData.currentStep + 1 < STEPS.length ? draftData.currentStep + 1 : draftData.currentStep)
    }
    setShowContinueModal(false)
  }

  const isConfirm = stepValidity[step] === true

  const handleValidChange = useCallback((isValid) => {
    setStepValidity(prev => ({ ...prev, [step]: isValid }))
  }, [step])

  const handleCorporationChange = useCallback((value) => {
    setIsCorporation(value)
  }, [])

  const handleFirstDataChange = useCallback((data) => {
    setFirstData(data)
  }, [])

  const handleSecondDataChange = useCallback((data) => {
    setSecondData(data)
  }, [])

  const handleThirdDataChange = useCallback((data) => {
    setThirdData(data)
  }, [])

  const handleFourthDataChange = useCallback((data) => {
    setFourthData(data)
  }, [])

  const handleFifthDataChange = useCallback((data) => {
    setFifthData(data)
  }, [])

  const animateTransition = (newStep, dir) => {
    if (isAnimating) return
    setIsAnimating(true)

    slideTransition({
      contentRef,
      direction: dir,
      onMidpoint: () => setStep(newStep),
      onComplete: () => setIsAnimating(false)
    })
  }

  const handleNext = () => {
    if (isAnimating || !isConfirm) return
    // 3단계(임대인 계좌)는 송금 사고 방지를 위해 확인 모달을 거친 뒤 진행
    if (STEPS[step] === 'third') {
      setShowAccountConfirm(true)
      return
    }
    proceedNext()
  }

  const proceedNext = async () => {
    // 현재 단계 데이터 저장 (5단계는 파일이므로 스킵)
    if (step !== 4) {
      const stepDataMap = {
        0: firstData,
        1: secondData,
        2: thirdData,
        3: fourthData,
      }
      await saveRentStep(rentId, step, stepDataMap[step])
    }

    if (step < STEPS.length - 1) {
      animateTransition(step + 1, 'next')
    } else {
      // 수정 모드: 변경된 필드만 PATCH (실무 기반)
      if (isEditMode && contractId) {
        try {
          const init = initialEditData
          const patchBody = {}

          if (init?.firstData) {
            const nameChanged = firstData?.name !== init.firstData?.name
            const rentChanged = (firstData?.rent || '') !== (init.firstData?.rent || '')
            const mgmtChanged = firstData?.hasManagementFee !== init.firstData?.hasManagementFee ||
              (firstData?.managementFee || '') !== (init.firstData?.managementFee || '')
            if (nameChanged) patchBody.tenantName = firstData?.name ?? undefined
            if (rentChanged) {
              const n = parseInt((firstData?.rent || '').replace(/,/g, ''), 10)
              if (n >= 0) patchBody.rentAmount = n
            }
            if (mgmtChanged) {
              patchBody.managementFee = firstData?.hasManagementFee
                ? parseInt((firstData?.managementFee || '').replace(/,/g, ''), 10) || 0
                : 0
            }
          }

          if (init?.secondData) {
            const autoDay = secondData?.dateSelection?.autoDay
            const initAutoDay = init.secondData?.dateSelection?.autoDay
            const manualDate = secondData?.dateSelection?.manualDate
            const initManual = init.secondData?.dateSelection?.manualDate
            const addrTitle = secondData?.addressSelection?.address?.title ?? ''
            const initAddr = init.secondData?.addressSelection?.address?.title ?? ''
            const alias = secondData?.addressSelection?.alias ?? ''
            const initAlias = init.secondData?.addressSelection?.alias ?? ''
            const addrDetail = secondData?.addressSelection?.addressDetail ?? ''
            const initAddrDetail = init.secondData?.addressSelection?.addressDetail ?? ''
            if (autoDay !== initAutoDay || manualDate !== initManual) {
              // 결제 유형 결정: autoDay가 있으면 RECURRING, manualDate면 ONE_TIME
              if (autoDay != null) {
                patchBody.paymentType = 'RECURRING'
                patchBody.paymentDay = autoDay
              } else if (manualDate != null) {
                patchBody.paymentType = 'ONE_TIME'
                patchBody.oneTimePaymentDate = manualDate
                // manualDate에서 일자 추출하여 paymentDay로 전송
                const day = new Date(manualDate).getDate()
                patchBody.paymentDay = Math.min(day, 28)
              }
            }
            if (addrTitle !== initAddr) patchBody.propertyAddress = addrTitle || undefined
            if (alias !== initAlias) patchBody.propertyAddressAlias = alias || undefined
            if (addrDetail !== initAddrDetail) patchBody.propertyAddressDetail = addrDetail ?? ''
          }

          if (init?.thirdData) {
            const lessor = thirdData?.nameData?.lessorName ?? ''
            const initLessor = init.thirdData?.nameData?.lessorName ?? ''
            const effectiveDepositor = n => (n?.isDifferentDepositor && n?.depositorName ? n.depositorName : n?.lessorName) ?? ''
            const depositor = effectiveDepositor(thirdData?.nameData)
            const initDep = effectiveDepositor(init.thirdData?.nameData)
            const bank = thirdData?.bankData?.selectedBank
            const initBank = init.thirdData?.bankData?.selectedBank
            const acc = thirdData?.bankData?.accountNumber ?? ''
            const initAcc = init.thirdData?.bankData?.accountNumber ?? ''
            const corp = thirdData?.nameData?.isCorporation
            const initCorp = init.thirdData?.nameData?.isCorporation
            if (lessor !== initLessor) patchBody.landlordName = lessor || undefined
            if (depositor !== initDep) patchBody.landlordDepositorName = depositor || undefined
            if (bank !== initBank) patchBody.landlordBankName = bank ? (BANKS_BY_ID[bank]?.label ?? undefined) : undefined
            if (acc !== initAcc) patchBody.landlordAccountNumber = acc || undefined
            if (corp !== initCorp) patchBody.isCorporate = corp ?? undefined
          }

          if (init?.fourthData) {
            const contractRent = fourthData?.contractRent ?? ''
            const initContractRent = init.fourthData?.contractRent ?? ''
            const extended = fourthData?.isContractExtended
            const initExtended = init.fourthData?.isContractExtended
            if (contractRent !== initContractRent) {
              const n = fourthData?.contractRent
                ? parseInt(String(fourthData.contractRent).replace(/,/g, ''), 10)
                : null
              patchBody.contractRentAmount = n
            }
            if (extended !== initExtended) patchBody.isExtended = extended ?? undefined
          }

          // 새로 올리거나 바뀐 문서가 있으면 재검증 모달 표시
          const toVerify = []
            ; (fifthData?.leaseFiles || []).forEach((item) => {
              if (item instanceof File) toVerify.push({ file: item, type: 'lease' })
            })
            ; (fifthData?.extensionFiles || []).forEach((item) => {
              if (item instanceof File) toVerify.push({ file: item, type: 'extension' })
            })
            ; (fifthData?.businessFiles || []).forEach((item) => {
              if (item instanceof File) toVerify.push({ file: item, type: 'business' })
            })

          if (toVerify.length > 0) {
            // 파일 변경 시 재검증 모달 표시 (업로드 → PATCH → 검증을 모달에서 처리)
            // status 는 넘기지 않는다: 검수 결과에 따른 상태 전이는 백엔드 워커가 단독으로 결정한다.
            setPendingPatchBody(patchBody)
            setShowAnalysisModal(true)
            return
          }

          // 파일 변경 없음: 바로 PATCH
          const body = Object.fromEntries(
            Object.entries(patchBody).filter(([, v]) => v !== undefined && v !== '')
          )
          await updateContract(contractId, body)
          // 수정 완료 후 draft 삭제 (새 등록 시 임시저장 팝업 방지)
          if (rentId) {
            try { await deleteDraftRent(rentId) } catch (_) {}
          }
          const targetPath = (redirectPath === '/pay/contract/detail' && contractId)
            ? `/pay/contract/detail/${contractId}`
            : (redirectPath || `/pay/contract/detail/${contractId}`)
          navigate(targetPath, { replace: true, state: { toast: '수정 완료되었습니다' } })
        } catch (e) {
          console.error('계약 수정 실패:', e)
          alert(e.response?.data?.message || '계약 수정 중 오류가 발생했습니다. 다시 시도해주세요.')
        }
        return
      }
      // 신규: 마지막 단계 완료 시 분석 모달 표시
      setShowAnalysisModal(true)
    }
  }

  const handleBack = () => {
    if (isAnimating) return
    if (step === 0) {
      navigate(-1)
    } else {
      animateTransition(step - 1, 'back')
    }
  }

  const renderStep = () => {
    switch (STEPS[step]) {
      case 'first': return <SetFirst data={firstData} onValidChange={handleValidChange} onDataChange={handleFirstDataChange} />
      case 'second': return <SetSecond data={secondData} onValidChange={handleValidChange} onDataChange={handleSecondDataChange} />
      case 'third': return <SetThird data={thirdData} onValidChange={handleValidChange} onCorporationChange={handleCorporationChange} onDataChange={handleThirdDataChange} />
      case 'fourth': return <SetFourth data={fourthData} onValidChange={handleValidChange} onFourthDataChange={handleFourthDataChange} />
      case 'fifth': return <SetFifth data={fifthData} isCorporation={isCorporation} fourthData={fourthData} onValidChange={handleValidChange} onDataChange={handleFifthDataChange} />
      default: return null
    }
  }

  return (
    <div className='payContract'>
      {showAnalysisModal && (
        <ModalAnalysis
          files={[
            ...(fifthData.leaseFiles || []).filter(f => f instanceof File).map(file => ({ file, type: 'lease' })),
            ...(fifthData.extensionFiles || []).filter(f => f instanceof File).map(file => ({ file, type: 'extension' })),
            ...(fifthData.businessFiles || []).filter(f => f instanceof File).map(file => ({ file, type: 'business' })),
          ]}
          rentId={rentId}
          onRetry={() => { setShowAnalysisModal(false); setPendingPatchBody(null) }}
          onClose={() => { setShowAnalysisModal(false); setPendingPatchBody(null) }}
          draftData={{
            firstData,
            secondData,
            thirdData,
            fourthData,
            fifthData,
          }}
          redirectPath={redirectPath}
          isEditMode={isEditMode && !!contractId}
          contractId={contractId}
          reusableContractId={createdContractId}
          onContractCreated={setCreatedContractId}
          pendingPatchBody={pendingPatchBody}
          onUpdateComplete={() => {
            const targetPath = (redirectPath === '/pay/contract/detail' && contractId)
              ? `/pay/contract/detail/${contractId}`
              : (redirectPath || `/pay/contract/detail/${contractId}`)
            setShowAnalysisModal(false)
            setPendingPatchBody(null)
            navigate(targetPath, { replace: true, state: { toast: '수정 완료되었습니다' } })
          }}
        />
      )}
      <ModalContinue isOpen={showContinueModal} onNo={handleModalNo} onYes={handleModalYes} />
      <ModalAccountConfirm
        isOpen={showAccountConfirm}
        bankData={thirdData.bankData}
        depositorName={thirdData.nameData.isDifferentDepositor ? thirdData.nameData.depositorName : thirdData.nameData.lessorName}
        onNo={() => setShowAccountConfirm(false)}
        onYes={() => { setShowAccountConfirm(false); proceedNext() }}
      />
      <div className='payContract-header'>
        <div className='header-back' onClick={handleBack}>
          <img src={iconBack} alt='뒤로가기' />
        </div>
      </div>

      <div className='payContract-content' ref={contentRef}>
        {renderStep()}
      </div>

      <div className='payContract-footer'>
        <div className='footer-indicator'>
          {STEPS.map((_, index) => (
            <div
              key={index}
              className={`indicator-circle ${index === step ? 'active' : ''}`}
            />
          ))}
        </div>
        <button
          className={`footer-button ${isConfirm ? 'active' : ''}`}
          onClick={handleNext}
        >
          {step === STEPS.length - 1 ? '완료' : '다음'}
        </button>
      </div>
    </div>
  )
}
