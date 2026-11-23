/* contracts api */
import { apiClient } from '../httpClient'
import { getContractFileUrl } from '../contract'
import { resolveBankId } from '../../../components/payContract/3rd/banks'
import { calcPaymentFee } from '../../funtions/paymentFee'

export const mapAliasToCategory = (alias) => {
  const map = { home: 'house', store: 'store', etc: 'etc' }
  return map[alias] || 'house'
}

const parseAmount = (amountStr) => {
  if (typeof amountStr === 'number') return amountStr
  if (!amountStr) return 0
  return Number(String(amountStr).replace(/,/g, '')) || 0
}

/**
 * 사용자 계약 목록 + 수수료 조회 (홈 배너용)
 */
export const getContracts = async () => {
  try {
    const { data } = await apiClient.get('/api/v1/contracts', {
      params: { page: 0, size: 20 },
    })
    return {
      feeRate: data.feeRate ?? 2.9,
      addresses: (data.contracts ?? []).map((c) => ({
        id: c.id,
        paymentId: c.paymentId ?? null,
        address: c.address ?? '',
        amount: c.amount ?? '',
        amountNumber: parseAmount(c.amount),
        nextPayDate: c.nextPayDate ?? '',
        nextPaymentDate: c.nextPaymentDate ?? null,
        paymentDateLabel: c.paymentDateLabel ?? '다음 결제일',
        isCorporate: !!c.isCorporate,
        isRecurring: !!c.isRecurring,
        status: c.status ?? 'REGISTERED',
        transferFailed: !!c.transferFailed,
        cancelRequiredPaymentId: c.cancelRequiredPaymentId ?? null,
        stateChangedAt: c.stateChangedAt ?? null,
        category: mapAliasToCategory(c.propertyAddressAlias),
      })),
    }
  } catch (err) {
    console.error('getContracts 실패:', err)
    return { feeRate: 2.9, addresses: [] }
  }
}

export const getDraftRent = async () => {
  try {
    const { data } = await apiClient.get('/api/v1/contracts/draft')
    if (!data) return null

    const hasData = data.firstData || data.secondData || data.thirdData ||
      data.fourthData || data.fifthData || (data.currentStep && data.currentStep > 0)
    if (!hasData) return null

    return {
      id: data.id,
      currentStep: data.currentStep,
      firstData: data.firstData ? JSON.parse(data.firstData) : null,
      secondData: data.secondData ? JSON.parse(data.secondData) : null,
      thirdData: data.thirdData ? JSON.parse(data.thirdData) : null,
      fourthData: data.fourthData ? JSON.parse(data.fourthData) : null,
      fifthData: data.fifthData ? JSON.parse(data.fifthData) : null,
      updatedAt: data.updatedAt ?? null,
    }
  } catch (err) {
    if (err.response?.status === 404) return null
    throw err
  }
}

export const createNewRent = async () => {
  const { data } = await apiClient.post('/api/v1/contracts/draft')
  return { id: data.id }
}

export const saveRentStep = async (rentId, stepIndex, stepData) => {
  const { data } = await apiClient.patch('/api/v1/contracts/draft', {
    step: stepIndex,
    stepData: JSON.stringify(stepData),
  })
  return { success: true, rentId: data.id, stepIndex: data.currentStep }
}

/**
 * 기존 계약 정보 조회 (수정 모드용)
 * - lease/extension/business 파일은 Presigned URL로 미리보기 가능하도록 조회
 */
export const getRentById = async (rentId) => {
  const contractDetail = await getContractDetail(rentId)
  const draftFormat = convertContractToDraft(contractDetail)
  const files = contractDetail.files || {}

  if (files.contractFileUrl) {
    try {
      const { viewUrl } = await getContractFileUrl(rentId, 'lease')
      draftFormat.fifthData.leaseFiles = [{ url: viewUrl }]
    } catch (_) {
      draftFormat.fifthData.leaseFiles = []
    }
    draftFormat.existingContractFileUrl = files.contractFileUrl
  }

  if (files.extensionFileUrl) {
    try {
      const { viewUrl } = await getContractFileUrl(rentId, 'extension')
      draftFormat.fifthData.extensionFiles = [{ url: viewUrl }]
    } catch (_) {
      draftFormat.fifthData.extensionFiles = []
    }
  }

  if (files.businessFileUrl) {
    try {
      const { viewUrl } = await getContractFileUrl(rentId, 'business')
      draftFormat.fifthData.businessFiles = [{ url: viewUrl }]
    } catch (_) {
      draftFormat.fifthData.businessFiles = []
    }
  }

  return { id: rentId, ...draftFormat }
}

export const deleteDraftRent = async (rentId) => {
  await apiClient.delete('/api/v1/contracts/draft')
  return { success: true }
}

export const getAliasKorean = (alias) => {
  const aliasMap = { 'home': '집', 'store': '가게', 'etc': '기타' }
  return aliasMap[alias] || alias || ''
}

/**
 * 계약 정보를 Draft 형식으로 변환 (수정용)
 */
export const convertContractToDraft = (contract) => {
  const formatNumber = (num) => {
    if (!num && num !== 0) return ''
    return num.toLocaleString('ko-KR')
  }

  return {
    currentStep: 4,
    firstData: {
      name: contract.tenant?.name || '',
      rent: formatNumber(contract.rent?.amount) || '',
      hasManagementFee: (contract.rent?.managementFee || 0) > 0,
      managementFee: formatNumber(contract.rent?.managementFee) || '',
    },
    secondData: {
      dateSelection: {
        autoDay: contract.payment?.type === 'auto' ? contract.payment?.autoDay : null,
        manualDate: contract.payment?.type === 'manual' ? contract.payment?.manualDate : null,
      },
      addressSelection: {
        address: contract.address?.fullAddress ? { title: contract.address.fullAddress } : null,
        alias: contract.address?.rawAlias || null,
        addressDetail: contract.address?.detail || null,
      },
    },
    thirdData: {
      nameData: {
        lessorName: contract.landlord?.name || '',
        depositorName: contract.landlord?.depositorName || '',
        isCorporation: contract.landlord?.isCorporate || false,
        isDifferentDepositor: (contract.landlord?.depositorName || '') !== (contract.landlord?.name || ''),
      },
      bankData: {
        selectedBank: resolveBankId(contract.landlord?.bankName),
        accountNumber: contract.landlord?.accountNumber || '',
      },
    },
    fourthData: {
      isAmountDifferent: !!contract.rent?.contractRentAmount,
      contractRent: contract.rent?.contractRentAmount ? formatNumber(contract.rent.contractRentAmount) : '',
      isContractExtended: !!contract.rent?.isExtended,
    },
    fifthData: {
      leaseFiles: contract.files?.contractFileUrl ? [{ url: contract.files.contractFileUrl }] : [],
      extensionFiles: contract.files?.extensionFileUrl ? [{ url: contract.files.extensionFileUrl }] : [],
      businessFiles: contract.files?.businessFileUrl ? [{ url: contract.files.businessFileUrl }] : [],
    },
  }
}

/** 날짜 포맷팅 helper (getPaymentProceed, getPaymentSuccess 공통) */
const formatPaymentDate = (nextPaymentDate, paymentDay, paymentType, createdAt) => {
  if (nextPaymentDate) {
    const date = new Date(nextPaymentDate)
    return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일`
  }
  if (paymentDay && paymentType === 'RECURRING') {
    return `매월 ${paymentDay}일`
  }
  if (paymentType === 'ONE_TIME' && createdAt) {
    const date = new Date(createdAt)
    return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일`
  }
  return ''
}

/**
 * 결제 진행 정보 조회
 * @returns {Promise<Object>} 결제 진행 정보 (status 포함)
 * @throws API 에러 시 throw (더미 fallback 없음)
 */
export const getPaymentProceed = async (contractId) => {
  const { data } = await apiClient.get(`/api/v1/contracts/${contractId}`)

  let availablePoints = 0
  let availableCoupons = []
  try {
    const [userRes, couponRes] = await Promise.all([
      apiClient.get('/api/v1/users/me'),
      apiClient.get('/api/v1/coupons', { params: { status: 'ISSUED' } }),
    ])
    availablePoints = userRes.data?.pointBalance ?? 0
    const rawCoupons = couponRes.data?.coupons ?? couponRes.data?.content ?? []
    availableCoupons = Array.isArray(rawCoupons) ? rawCoupons : []
  } catch (_) {
    // 포인트/쿠폰 조회 실패 시 기본값 유지
  }

  return {
    id: data.id,
    status: data.status,
    recipient: {
      name: data.landlordName ?? '',
      bankName: data.landlordBankName ?? '',
      accountNumber: data.landlordAccountNumber ?? '',
    },
    schedule: {
      type: data.paymentType === 'RECURRING' ? 'auto' : 'manual',
      paymentDate: (() => {
        const today = new Date()
        return `${today.getFullYear()}년 ${today.getMonth() + 1}월 ${today.getDate()}일`
      })(),
      transferDate: formatPaymentDate(data.nextPaymentDate, data.paymentDay, data.paymentType, data.createdAt),
      nextPaymentDate: data.nextPaymentDate ?? null,
    },
    amount: {
      rent: data.rentAmount ?? 0,
      managementFee: data.managementFee ?? 0,
      baseFeeRate: 2.9,
      discountRate: data.discountRate != null ? Number(data.discountRate) : 0,
      feeRate: data.discountRate != null
        ? Math.max(0, 2.9 * (1 - Number(data.discountRate) / 100))
        : 2.9,
    },
    benefits: {
      availablePoints,
      appliedCoupon: null,
      coupons: availableCoupons.map(c => ({
        id: c.id,
        couponId: c.couponId,
        couponCode: c.couponCode,
        couponName: c.couponName,
        discountType: c.discountType,
        discountValue: Number(c.discountValue),
        validUntil: c.validUntil,
        status: c.status,
      })),
    },
    // 선정산(당일/주말·공휴일·연휴 결제) — 해당될 때만 프론트에서 선정산 UI 노출
    preSettlement: {
      applicable: !!data.isPreSettlement,
      type: data.preSettlementType ?? null,
      feeRate: data.preSettlementFeeRate != null ? Number(data.preSettlementFeeRate) : 1.0,
      fee: data.preSettlementFee != null ? Number(data.preSettlementFee) : 0,
    },
    // 선정산이 꺼져 있어 지금은 결제할 수 없는 계약(당일 송금·납부일까지 영업일 없음)
    paymentBlocked: !!data.paymentBlocked,
    userId: String(data.userId ?? data.tenantId ?? ''),
    orderId: data.orderId ?? `ORDER_${Date.now()}_${data.id}`,
  }
}

export const getContractDetail = async (contractId) => {
  const { data } = await apiClient.get(`/api/v1/contracts/${contractId}`)
  return {
    id: data.id,
    isUnderReview: data.status === 'DRAFT' || data.status === 'REVIEW_PENDING',
    status: data.status,
    transferFailed: !!data.transferFailed,
    cancelRequiredPaymentId: data.cancelRequiredPaymentId ?? null,
    rejectReason: data.rejectReason ?? null,
    tenant: {
      name: data.tenantName ?? '',
      displayName: data.tenantName ?? '',
    },
    landlord: {
      name: data.landlordName ?? '',
      isCorporate: !!data.isCorporate,
      depositorName: data.landlordDepositorName ?? '',
      bankName: data.landlordBankName ?? '',
      accountNumber: data.landlordAccountNumber ?? '',
    },
    address: (() => {
      const full = data.propertyAddress ?? '';
      const det = data.propertyAddressDetail ?? '';
      let mainAddr = full;
      let detailAddr = det;
      if (det && full.includes(det)) {
        mainAddr = full.replace(`, ${det}`, '').replace(det, '').trim() || full;
      } else if (!det) {
        const ci = full.indexOf('), ');
        if (ci !== -1) {
          mainAddr = full.slice(0, ci + 1);
          detailAddr = full.slice(ci + 3);
        }
      }
      return {
        fullAddress: mainAddr,
        detail: detailAddr,
        alias: getAliasKorean(data.propertyAddressAlias),
        rawAlias: data.propertyAddressAlias ?? '',
      };
    })(),
    payment: {
      type: data.paymentType === 'RECURRING' ? 'auto' : 'manual',
      autoDay: data.paymentDay ?? null,
      manualDate: data.nextPaymentDate ?? null,
    },
    rent: {
      amount: data.rentAmount ?? 0,
      managementFee: data.managementFee ?? 0,
      totalAmount: data.finalAmount ?? 0,
      contractRentAmount: data.contractRentAmount ?? null,
      isExtended: !!data.isExtended,
    },
    files: {
      contractFileUrl: data.contractFileUrl ?? null,
      extensionFileUrl: data.extensionFileUrl ?? null,
      businessFileUrl: data.businessFileUrl ?? null,
    },
  }
}

/**
 * 결제 성공 정보 조회
 * @throws API 에러 시 throw (더미 fallback 없음)
 */
export const getPaymentSuccess = async (contractId, knownAmount = null) => {
  if (!contractId) throw new Error('contractId is required')

  const data = await getPaymentProceed(contractId)
  const recipient = data?.recipient ?? {}
  const schedule = data?.schedule ?? {}
  const amount = data?.amount ?? {}
  // 실제 결제액은 결제 준비 때 저장한 draft(쿠폰·포인트 반영). 없으면 계약 기준 예상액(부가세 포함).
  const { subtotal, feeTotal } = calcPaymentFee({ ...amount, preSettlement: data?.preSettlement })
  const totalAmount = knownAmount ?? subtotal + feeTotal

  const now = new Date()
  const paymentCompletedDate = `${now.getFullYear()}년 ${now.getMonth() + 1}월 ${now.getDate()}일`

  return {
    id: data.id ?? contractId,
    paymentType: schedule.type ?? 'manual',
    paymentCompletedDate,
    rentDueDate: schedule.paymentDate ?? '-',
    recipientName: recipient.name ?? '',
    bankName: recipient.bankName ?? '',
    accountNumber: recipient.accountNumber ?? '',
    totalAmount,
  }
}

/**
 * 결제 실패 정보 조회
 * @throws API 에러 시 throw (더미 fallback 없음)
 */
export const getPaymentFail = async (contractId, knownAmount = null) => {
  if (!contractId) throw new Error('contractId is required')

  const data = await getPaymentProceed(contractId)
  const recipient = data?.recipient ?? {}
  const amount = data?.amount ?? {}
  // 실제 결제액은 결제 준비 때 저장한 draft(쿠폰·포인트 반영). 없으면 계약 기준 예상액(부가세 포함).
  const { subtotal, feeTotal } = calcPaymentFee({ ...amount, preSettlement: data?.preSettlement })
  const totalAmount = knownAmount ?? subtotal + feeTotal

  return {
    id: data.id ?? contractId,
    recipientName: recipient.name ?? '',
    bankName: recipient.bankName ?? '',
    accountNumber: recipient.accountNumber ?? '',
    totalAmount,
  }
}

export const FILE_TYPE_LABELS = {
  lease: '임대차 계약서',
  extension: '계약 연장 확인서',
  business: '사업자 등록증',
}

const ANALYSIS_POLL_INTERVAL_MS = 2000
const ANALYSIS_POLL_TIMEOUT_MS = 10 * 60 * 1000

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

/**
 * 비동기 분석 잡 생성 (202 ACCEPTED, 즉시 jobId 반환).
 * contractId 를 전달하면 워커가 분석 성공 시 contract.status 를 DRAFT -> REGISTERED 로 전이.
 */
export const startAnalyzeJob = async (file, fileType, contractId) => {
  const formData = new FormData()
  formData.append('file', file)
  formData.append('fileType', fileType)
  if (contractId != null) {
    formData.append('contractId', String(contractId))
  }
  const { data } = await apiClient.post('/api/v1/contracts/analyze-async', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return {
    jobId: data.jobId,
    status: data.status,
    fileType: data.fileType,
    fileName: data.fileName,
  }
}

/**
 * 비동기 분석 잡 상태 단건 조회.
 * status: PENDING | PROCESSING | DONE | FAILED | CANCELLED
 */
export const getAnalysisJob = async (jobId) => {
  const { data } = await apiClient.get(`/api/v1/contracts/analyze-jobs/${jobId}`)
  return {
    jobId: data.jobId,
    status: data.status,
    fileType: data.fileType,
    fileName: data.fileName,
    success: data.success,
    failReason: data.failReason,
  }
}

/**
 * 비동기 분석 잡 취소. 멱등 — 이미 종료/취소된 잡은 no-op (백엔드에서 처리).
 * 일반적인 라우트 이동/모달 unmount 경로에서 호출.
 */
export const cancelAnalysisJob = async (jobId) => {
  if (!jobId) return
  try {
    await apiClient.delete(`/api/v1/contracts/analyze-jobs/${jobId}`)
  } catch (_) {
    // 취소 실패는 무시 — 서버 잡은 결국 끝까지 가더라도 클라이언트는 신경 안 씀.
  }
}

/**
 * 비동기 분석 + 폴링. { success, fileType, fileName, failReason } 모양으로 반환.
 * contractId 를 넘기면 분석 성공 시 contract.status 가 REGISTERED 로 자동 전이됨.
 * @param {File} file
 * @param {string} fileType
 * @param {{ onJobStart?: (jobId: string) => void, contractId?: number|string }} [options]
 */
export const analyzeContractFileAsync = async (file, fileType, options = {}) => {
  const { onJobStart, contractId } = options
  try {
    const { jobId, fileName: serverFileName } = await startAnalyzeJob(file, fileType, contractId)
    const fileName = serverFileName ?? file.name
    try {
      onJobStart?.(jobId)
    } catch (_) {
      // 콜백 실패는 분석 폴링과 무관
    }
    const deadline = Date.now() + ANALYSIS_POLL_TIMEOUT_MS

    while (Date.now() < deadline) {
      await sleep(ANALYSIS_POLL_INTERVAL_MS)
      const job = await getAnalysisJob(jobId)
      if (job.status === 'DONE' || job.status === 'FAILED') {
        return {
          success: !!job.success,
          fileType: job.fileType ?? fileType,
          fileName: job.fileName ?? fileName,
          failReason: job.failReason ?? null,
        }
      }
      if (job.status === 'CANCELLED') {
        return { success: false, fileType, fileName, failReason: '취소되었어요.' }
      }
    }
    return {
      success: false,
      fileType,
      fileName,
      failReason: '분석이 너무 오래 걸리고 있어요. 잠시 후 다시 시도해주세요.',
    }
  } catch (err) {
    return {
      success: false,
      fileType,
      fileName: file.name,
      failReason: '문서 분석에 실패했어요. 다시 시도해주세요.',
    }
  }
}

/**
 * 등록 내역(계약) 삭제
 */
export const deleteContract = async (contractId) => {
  const response = await apiClient.delete(`/api/v1/contracts/${contractId}`)
  return response.data
}
