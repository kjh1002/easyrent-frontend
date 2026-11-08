// 홈 히어로 카드 정렬 유틸 v2.0 (밴드 B1~B4 우선순위 로직).
// 밴드(B0~B4) 로 그룹 → 밴드 내부는 납부일 임박 순.
// Contract.status (+ FORM_DRAFT 합성) 를 그대로 밴드 매핑 키로 사용.

// 밴드 (값이 작을수록 앞). B0(PAYMENT_BLOCKED) 는 현재 미구현.
const BAND = {
  REGISTERED: 1,     // B1 진행 중 - PAYMENT_DUE (미결제)
  TRANSFER_FAILED: 1,
  TRANSFERRING: 1,   // B1 진행 중 - REMIT_IN_PROGRESS (송금 중)
  SCHEDULED: 1,      // B1 진행 중 - REMIT_WAITING (송금 대기)
  PAID: 2,           // B2 완료 - REMIT_DONE
  DRAFT: 3,          // B3 검수 - AI 자동 검수 중 (RENT_REVIEW_PENDING)
  REVIEW_PENDING: 3, // B3 검수 - 관리자 수동 검수 중
  CANCELLED: 3,
  FORM_DRAFT: 4,     // B4 작성중 - RENT_SETUP_INCOMPLETE
}

// B1 내부 납부일 동점 시 서브 순위 (미결제 → 송금 중 → 송금 대기)
const B1_SUB_RANK = {
  REGISTERED: 0,
  TRANSFERRING: 1,
  SCHEDULED: 2,
}

const dateOf = (iso) => (iso ? new Date(iso).getTime() : null)
const timeOf = (iso) => (iso ? new Date(iso).getTime() : 0)

// null 은 뒤로 밀림. 둘 다 null 이면 0.
const compareDateAscNullsLast = (a, b) => {
  if (a === b) return 0
  if (a === null) return 1
  if (b === null) return -1
  return a - b
}

const compareCards = (a, b) => {
  const ba = BAND[a.status] ?? 99
  const bb = BAND[b.status] ?? 99
  if (ba !== bb) return ba - bb

  switch (ba) {
    case 1: { // B1: 납부일 asc → sub-rank asc → recency desc
      const cmp = compareDateAscNullsLast(dateOf(a.nextPaymentDate), dateOf(b.nextPaymentDate))
      if (cmp !== 0) return cmp
      const sa = B1_SUB_RANK[a.status] ?? 99
      const sb = B1_SUB_RANK[b.status] ?? 99
      if (sa !== sb) return sa - sb
      return timeOf(b.stateChangedAt) - timeOf(a.stateChangedAt)
    }
    case 2: { // B2 완료: 완료일(=stateChangedAt) desc
      return timeOf(b.stateChangedAt) - timeOf(a.stateChangedAt)
    }
    case 3: { // B3 검수: 둘 다 납부일 있으면 asc, 아니면 recency desc
      const da = dateOf(a.nextPaymentDate)
      const db = dateOf(b.nextPaymentDate)
      if (da !== null && db !== null) return da - db
      return timeOf(b.stateChangedAt) - timeOf(a.stateChangedAt)
    }
    case 4: // B4 작성중: recency desc
    default:
      return timeOf(b.stateChangedAt) - timeOf(a.stateChangedAt)
  }
}

export const sortHeroCards = (entries) => [...entries].sort(compareCards)
