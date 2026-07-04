const PRIORITY = {
  REGISTERED: 90,      // 결제 전 (PAYMENT_DUE)
  TRANSFERRING: 80,    // 송금 중 (REMIT_IN_PROGRESS)
  // PAID: paidPriority() 로 계산 (당일 70 / 이후 10)
  SCHEDULED: 60,       // 송금 대기 (REMIT_WAITING)
  DRAFT: 40,           // 분석 중 (RENT_SETUP_INCOMPLETE 에 흡수)
  FORM_DRAFT: 40,      // 다단계 폼 임시저장
  REVIEW_PENDING: 30,  // 관리자 수동 검수
}

// PAID 시간감쇠: 완료 당일 자정(로컬) 까지 부스트, 이후 archive
const paidPriority = (stateChangedAt, now) => {
  if (!stateChangedAt) return 10
  const boostEnd = new Date(stateChangedAt)
  boostEnd.setHours(23, 59, 59, 999)
  return now <= boostEnd ? 70 : 10
}

const effectivePriority = (entry, now) => {
  if (entry.status === 'PAID') return paidPriority(entry.stateChangedAt, now)
  return PRIORITY[entry.status] ?? 0
}

// 1차 키: 우선순위 desc, 2차 키: stateChangedAt desc (최근 갱신 우선)
export const sortHeroCards = (entries, now = new Date()) =>
  [...entries].sort((a, b) => {
    const pa = effectivePriority(a, now)
    const pb = effectivePriority(b, now)
    if (pa !== pb) return pb - pa
    const ta = a.stateChangedAt ? new Date(a.stateChangedAt).getTime() : 0
    const tb = b.stateChangedAt ? new Date(b.stateChangedAt).getTime() : 0
    return tb - ta
  })
