// src/js/funtions/date/formatPaymentDate.js

/**
 * 날짜를 한국어 형식으로 포맷팅
 * @param {string} dateStr - ISO 날짜 문자열 (예: "2026-02-14")
 * @returns {string} 한국어 날짜 (예: "2026년 2월 14일")
 */
export function formatDateToKorean(dateStr) {
    if (!dateStr) return ''
    const [y, m, d] = String(dateStr).split('-')
    if (!y || !m || !d) return dateStr
    return `${y}년 ${parseInt(m, 10)}월 ${parseInt(d, 10)}일`
}

/**
 * 다음 결제일 계산
 * @param {number} paymentDay - 결제일 (1~28)
 * @returns {Date} 다음 결제 예정일
 */
export function calculateNextPaymentDate(paymentDay) {
    const today = new Date()
    const currentYear = today.getFullYear()
    const currentMonth = today.getMonth() // 0-based (0 = 1월)
    const currentDay = today.getDate()

    // 이번 달의 결제일
    let nextYear = currentYear
    let nextMonth = currentMonth

    // 이번 달 결제일이 이미 지났으면 다음 달로
    if (currentDay >= paymentDay) {
        nextMonth += 1
        if (nextMonth > 11) {
            nextMonth = 0
            nextYear += 1
        }
    }

    // 해당 월의 마지막 날짜 구하기
    const lastDayOfMonth = new Date(nextYear, nextMonth + 1, 0).getDate()
    const actualDay = Math.min(paymentDay, lastDayOfMonth)

    return new Date(nextYear, nextMonth, actualDay)
}

/**
 * 다음 결제일을 한국어로 포맷팅
 * @param {number} paymentDay - 결제일 (1~28)
 * @returns {string} 한국어 날짜 (예: "2026년 3월 15일")
 */
export function formatNextPaymentDate(paymentDay) {
    const nextDate = calculateNextPaymentDate(paymentDay)
    const year = nextDate.getFullYear()
    const month = nextDate.getMonth() + 1
    const day = nextDate.getDate()
    return `${year}년 ${month}월 ${day}일`
}
