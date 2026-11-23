/* pay history api - 실제 백엔드 연동 */
import { apiClient } from '../httpClient';

/** null/undefined일 때만 대체값 반환 (?? 대신 구형 환경 호환) */
const def = (v, d) => (v != null ? v : d);

/**
 * 표시용 결제 번호: PAY + yyyyMMdd + 결제별 고유 4자리 (같은 날 여러 건 구분)
 * @param {string} approvedAtOrDate - 승인일시
 * @param {number|string} paymentId - 결제 id (같은 날 유일성 보장용)
 */
export const formatDisplayPaymentId = (approvedAtOrDate, paymentId) => {
  const id = paymentId != null ? Number(paymentId) : 0
  const suffix = String(Math.abs(id) % 10000).padStart(4, '0')
  if (!approvedAtOrDate) return id ? `PAY${suffix}` : ''
  const d = new Date(approvedAtOrDate)
  if (Number.isNaN(d.getTime())) return id ? `PAY${suffix}` : ''
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `PAY${y}${m}${day}${suffix}`
}

/** API method 값 → 표시용 (신용카드, 카카오페이, 네이버페이 중 하나) */
export const getPaymentMethodLabel = (method) => {
  if (!method) return '신용카드'
  const m = String(method).toUpperCase()
  if (m === 'CARD') return '신용카드'
  if (m === 'KAKAOPAY') return '카카오페이'
  if (m === 'NAVERPAY') return '네이버페이'
  if (m === 'TRANSFER') return '이체'
  return '신용카드'
}

/** 결제 상태 결정: 송금 완료(transferredAt)면 transferred, completed인데 오늘이 월세 납부일이면 송금중(transferring) */
const resolveStatus = (rawStatus, paymentDay, fallbackForFailed = 'failed', transferredAt = null) => {
  const isCompleted = rawStatus === 'SUCCESS' || rawStatus === 'COMPLETED'
  if (!isCompleted) return fallbackForFailed
  if (transferredAt) return 'transferred'
  const day = paymentDay != null ? Number(paymentDay) : null
  if (day && new Date().getDate() === day) return 'transferring'
  return 'completed'
}

/** 리스트용 날짜: yyyy년 M월 d일 */
export const formatListDate = (dateStr) => {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return ''
  return `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일`
}

/**
 * 최근 결제 내역 조회 (상위 3개)
 * - 백엔드 API: GET /api/v1/payments?page=0&size=3
 * - API는 snake_case로 내려옴 (final_amount, approved_at, property_address, order_id, order_name)
 */
export const getPaymentHistoryRecent = async () => {
  try {
    const response = await apiClient.get('/api/v1/payments', {
      params: { page: 0, size: 3 }
    });

    const raw = def(response.data.payments, def(response.data.content, []));
    const payments = Array.isArray(raw) ? raw : [];
    return payments.map(p => {
      const approvedAt = def(p.approved_at, def(p.approvedAt, p.createdAt));
      const paymentDay = def(p.payment_day, def(p.paymentDay, null));
      const transferredAt = def(p.transferred_at, def(p.transferredAt, null));
      return {
        id: p.id,
        contractId: def(p.contract_id, p.contractId),
        address: [def(p.property_address, def(p.propertyAddress, def(p.contractAddress, def(p.address, '')))), def(p.property_address_detail, p.propertyAddressDetail)].filter(Boolean).join(' '),
        amount: Number(def(p.final_amount, def(p.finalAmount, def(p.amount, 0)))),
        date: formatListDate(approvedAt),
        dateRaw: approvedAt != null ? approvedAt : '',
        orderId: def(p.order_id, def(p.orderId, '')),
        orderName: def(p.order_name, def(p.orderName, '')),
        displayPaymentId: formatDisplayPaymentId(approvedAt, p.id),
        method: def(p.method, p.paymentMethod),
        cardCompany: def(p.card_company, def(p.cardCompany, '')),
        cardNumber: def(p.card_number, def(p.cardNumber, '')),
        transferredAt,
        cancelledAt: def(p.cancelled_at, def(p.cancelledAt, null)),
        paymentDay,
        paymentType: def(p.payment_type, def(p.paymentType, null)),
        nextPaymentDate: def(p.next_payment_date, def(p.nextPaymentDate, null)),
        status: p.cancelRequested ? 'cancel_requested' : p.transferFailed ? 'transfer_failed' : resolveStatus(p.status, paymentDay, 'failed', transferredAt)
      }
    })
  } catch (error) {
    console.error('최근 결제 내역 조회 실패:', error);
    return [];
  }
};

/**
 * 전체 결제 내역 조회
 * - 백엔드 API: GET /api/v1/payments
 * - API는 snake_case로 내려옴
 */
export const getPaymentHistoryAll = async (page = 0, size = 20) => {
  try {
    const response = await apiClient.get('/api/v1/payments', {
      params: { page, size }
    });

    const raw = def(response.data.payments, def(response.data.content, []));
    const payments = Array.isArray(raw) ? raw : [];
    return payments.map(p => {
      const approvedAt = def(p.approved_at, def(p.approvedAt, p.createdAt));
      const paymentDay = def(p.payment_day, def(p.paymentDay, null));
      const transferredAt = def(p.transferred_at, def(p.transferredAt, null));
      return {
        id: p.id,
        contractId: def(p.contract_id, p.contractId),
        address: [def(p.property_address, def(p.propertyAddress, def(p.contractAddress, def(p.address, '')))), def(p.property_address_detail, p.propertyAddressDetail)].filter(Boolean).join(' '),
        amount: Number(def(p.final_amount, def(p.finalAmount, def(p.amount, 0)))),
        date: formatListDate(approvedAt),
        dateRaw: approvedAt != null ? approvedAt : '',
        orderId: def(p.order_id, def(p.orderId, '')),
        orderName: def(p.order_name, def(p.orderName, '')),
        displayPaymentId: formatDisplayPaymentId(approvedAt, p.id),
        type: getPaymentMethodLabel(def(p.method, p.paymentMethod)),
        method: def(p.method, p.paymentMethod),
        cardCompany: def(p.card_company, def(p.cardCompany, '')),
        cardNumber: def(p.card_number, def(p.cardNumber, '')),
        transferredAt,
        cancelledAt: def(p.cancelled_at, def(p.cancelledAt, null)),
        paymentDay,
        paymentType: def(p.payment_type, def(p.paymentType, null)),
        nextPaymentDate: def(p.next_payment_date, def(p.nextPaymentDate, null)),
        category: def(p.property_address_alias, def(p.propertyAddressAlias, 'home')),
        status: p.cancelRequested ? 'cancel_requested' : p.transferFailed ? 'transfer_failed' : resolveStatus(p.status, paymentDay, 'cancelled', transferredAt)
      }
    })
  } catch (error) {
    console.error('전체 결제 내역 조회 실패:', error);
    return [];
  }
};

/**
 * 계약별 최신 완료 결제 ID 조회 (성공 페이지에서 결제 상세로 이동할 때 사용)
 * - 백엔드 API: GET /api/v1/payments?page=0&size=20
 */
export const getLatestPaymentIdByContractId = async (contractId) => {
  if (!contractId) return null
  try {
    const list = await getPaymentHistoryAll(0, 30)
    const completed = list.find(
      p => Number(p.contractId) === Number(contractId) && p.status === 'completed'
    )
    return completed != null && completed.id != null ? completed.id : null
  } catch (error) {
    if (import.meta.env.DEV) console.debug('getLatestPaymentIdByContractId 실패:', error)
    return null
  }
};

/**
 * 계약별 지난 결제일 조회 (PayInfo 페이지 하단 "지난 결제일" 표시용)
 * - 백엔드 GET /api/v1/payments 응답에는 계약 단건의 "지난 결제일" 필드가 없어
 *   결제 내역에서 해당 계약의 완료된 결제 중 가장 최근 승인일(approved_at)을 계산해 사용한다.
 * - 리스트 정렬이 보장되지 않으므로 승인일 최댓값을 직접 고른다.
 * @param {string|number} contractId
 * @returns {Promise<string|null>} 승인일 원본 문자열(ISO) 또는 null
 */
export const getLastPaymentDateByContractId = async (contractId) => {
  if (!contractId) return null
  try {
    const list = await getPaymentHistoryAll(0, 30)
    const paid = list.filter(
      p =>
        Number(p.contractId) === Number(contractId) &&
        (p.status === 'completed' || p.status === 'transferring' || p.status === 'transferred') &&
        p.dateRaw
    )
    if (paid.length === 0) return null
    const latest = paid.reduce((a, b) =>
      new Date(b.dateRaw).getTime() > new Date(a.dateRaw).getTime() ? b : a
    )
    return latest.dateRaw || null
  } catch (error) {
    if (import.meta.env.DEV) console.debug('getLastPaymentDateByContractId 실패:', error)
    return null
  }
};

/**
 * 결제 상세 내역 조회
 * - 백엔드 API: GET /api/v1/payments/{id}
 */
const formatApprovedAt = (v) => {
  if (!v) return ''
  const d = new Date(v)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  const h = String(d.getHours()).padStart(2, '0')
  const min = String(d.getMinutes()).padStart(2, '0')
  const s = String(d.getSeconds()).padStart(2, '0')
  return `${y}년 ${Number(m)}월 ${Number(day)}일 ${h}:${min}:${s}`
}

const formatPaymentDate = (v) => {
  if (!v) return ''
  const d = new Date(v)
  return `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일`
}

/**
 * 결제 취소
 * - 백엔드 API: POST /api/v1/payments/{id}/cancel
 */
export const cancelPayment = async (paymentId) => {
  try {
    const response = await apiClient.post(`/api/v1/payments/${paymentId}/cancel`);
    return response.data;
  } catch (error) {
    console.error('결제 취소 실패:', error);
    throw error;
  }
};

export const getPaymentDetail = async (paymentId) => {
  try {
    const response = await apiClient.get(`/api/v1/payments/${paymentId}`);
    const p = response.data;
    const amount = Number(def(p.final_amount, def(p.finalAmount, def(p.amount, 0))));
    const paymentDay = def(p.payment_day, def(p.paymentDay, null));
    const paymentType = def(p.payment_type, def(p.paymentType, null));
    const nextPaymentDate = def(p.next_payment_date, def(p.nextPaymentDate, null));
    const transferredAt = def(p.transferred_at, def(p.transferredAt, null));
    const status = p.transferFailed ? 'transfer_failed' : resolveStatus(p.status, paymentDay, 'cancelled', transferredAt);
    const paymentDayLabel =
      paymentType === 'ONE_TIME' && nextPaymentDate
        ? formatPaymentDate(nextPaymentDate)
        : paymentDay != null ? `${paymentDay}일` : '';

    const approvedAt = def(p.approved_at, def(p.approvedAt, p.createdAt));
    const displayId = formatDisplayPaymentId(approvedAt, p.id) || def(p.order_id, String(p.id));

    return {
      id: p.id,
      userId: def(p.user_id, def(p.userId, null)),
      contractId: def(p.contract_id, def(p.contractId, null)),
      amount,
      status,
      paymentId: displayId,
      receiptUrl: def(p.receipt_url, def(p.receiptUrl, '')),
      transferredAt,
      cancelledAt: def(p.cancelled_at, def(p.cancelledAt, null)),
      // 서버 판정(선정산 불가, 일반정산은 납부일 전날 23:00까지). 구버전 응답엔 없음(undefined).
      cancelable: typeof p.cancelable === 'boolean' ? p.cancelable : undefined,
      // 취소 요청 접수(PG 처리 대기) — 결제는 아직 취소 전
      cancelRequested: !!p.cancelRequested,
      paymentType,
      paymentInfo: {
        type: paymentType === 'RECURRING' ? '정기 결제' : '일회성 결제',
        approvedAt: formatApprovedAt(def(p.approved_at, def(p.approvedAt, p.createdAt))),
        paymentDay: paymentDayLabel,
        nextPaymentDate: formatPaymentDate(nextPaymentDate),
        transferredAt: formatApprovedAt(def(p.transferred_at, p.transferredAt)),
        cancelledAt: formatApprovedAt(def(p.cancelled_at, p.cancelledAt))
      },
      paymentMethod: {
        method: def(p.card_company, p.cardCompany) ? `${def(p.card_company, p.cardCompany)} ${getPaymentMethodLabel(p.method)}` : getPaymentMethodLabel(p.method),
        cardNumber: def(p.card_number, def(p.cardNumber, '')),
        approvalNumber: def(p.pg_transaction_id, def(p.pgTransactionId, '')),
        installmentMonths: def(p.installment_months, def(p.installmentMonths, null))
      },
      amountDetail: {
        rent: Number(def(p.rent_amount, p.rentAmount)) || 0,
        managementFee: Number(def(p.management_fee, p.managementFee)) || 0,
        feeRate: Number(def(p.fee_rate, p.feeRate)) || 0,
        fee: Number(p.fee) || 0,
        preSettlementFee: Number(def(p.pre_settlement_fee, p.preSettlementFee)) || 0,
        vat: def(p.vat, null) != null ? Number(p.vat) : null,
        baseAmount: Number(def(p.base_amount, p.baseAmount)) || 0,
        couponDiscount: Number(def(p.coupon_discount, p.couponDiscount)) || 0,
        couponName: def(p.coupon_name, def(p.couponName, null)),
        pointDiscount: Number(def(p.point_discount, p.pointDiscount)) || 0,
        total: amount
      },
      tenant: {
        name: def(p.tenant_name, def(p.tenantName, '')),
        address: [def(p.property_address, def(p.propertyAddress, '')), def(p.property_address_detail, p.propertyAddressDetail)].filter(Boolean).join(' ')
      },
      recipient: {
        name: def(p.recipient_name, def(p.recipientName, '')),
        bank: def(p.bank_name, def(p.bankName, '')),
        accountNumber: def(p.account_number, def(p.accountNumber, ''))
      }
    };
  } catch (error) {
    console.error('결제 상세 내역 조회 실패:', error);
    throw error;
  }
};
