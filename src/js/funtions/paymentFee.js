// 결제 수수료 계산 — 백엔드 PaymentService.FeeBreakdown 과 같은 식 (수수료·혜택 정책 2026-10-04)
//   총 수수료 = round(원금 × (기본 요율 − 쿠폰 + 선정산 요율)), 부가세 = round(총 수수료 × 10%)
//   선정산분 = round(원금 × 선정산 요율)을 떼어 표시하고 나머지를 기본 수수료로 둔다.
// 요율은 정수(0.000001% 단위)로 바꿔 계산 — 2.9-1.5 같은 부동소수 오차로 백엔드와 1원 어긋나지 않게.
// (계약 할인율이 소수 둘째 자리면 요율이 2.86433% 처럼 소수 다섯째 자리까지 나온다)
const UNIT = 1000000
const toUnits = (percent) => Math.round((Number(percent) || 0) * UNIT)
const apply = (subtotal, units) => Math.round(subtotal * units / (UNIT * 100))

export function calcPaymentFee({ rent, managementFee, feeRate, preSettlement }) {
  const subtotal = (rent ?? 0) + (managementFee ?? 0)
  const preSettlementUnits = preSettlement?.applicable ? toUnits(preSettlement.feeRate ?? 1) : 0
  const totalFee = apply(subtotal, Math.max(0, toUnits(feeRate) + preSettlementUnits))
  const preSettlementFee = Math.min(apply(subtotal, preSettlementUnits), totalFee)
  const vat = Math.round(totalFee / 10)
  return { subtotal, fee: totalFee - preSettlementFee, preSettlementFee, vat, feeTotal: totalFee + vat }
}

// 결제 준비 시 NavigatorPayProceed 가 저장한 draft(easyrent.payment.draft) — 같은 계약(·주문)의 것만 돌려준다.
// 결과 화면은 콜백 처리 중 draft 가 지워지므로 마운트 시점에 한 번 읽어 둔다.
const DRAFT_KEY = 'easyrent.payment.draft'
export function readDraft(contractId, orderId) {
  try {
    const draft = JSON.parse(sessionStorage.getItem(DRAFT_KEY) || 'null')
    if (!draft || String(draft.contractId) !== String(contractId)) return null
    if (orderId && draft.orderId !== orderId) return null
    return draft
  } catch {
    return null // sessionStorage 접근 불가·파싱 실패
  }
}

export function clearDraft() {
  try {
    sessionStorage.removeItem(DRAFT_KEY)
  } catch {
    // 무시
  }
}

export const draftAmountOf = (draft) =>
  draft && Number.isFinite(Number(draft.finalAmount)) ? Number(draft.finalAmount) : null
