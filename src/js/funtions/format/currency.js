const MAX_AMOUNT = 999999999999 // 9999억 9999만 9999원 (조 단위 미만)

export function formatToKoreanWon(value) {
  if (!value) return '0원'
  const num = parseInt(value.replace(/,/g, ''), 10)
  if (isNaN(num) || num === 0) return '0원'

  const units = [
    { div: 100000000, unit: '억' },
    { div: 10000, unit: '만' },
    { div: 1, unit: '' }
  ]

  const parts = []
  let remaining = num

  for (const { div, unit } of units) {
    const val = Math.floor(remaining / div)
    if (val > 0) {
      parts.push(val.toLocaleString() + unit)
      remaining = remaining % div
    }
  }

  return parts.join(' ') + '원'
}

export function formatNumberWithComma(value, maxAmount = MAX_AMOUNT) {
  const numericValue = value.replace(/[^0-9]/g, '')
  if (!numericValue) return ''
  const num = parseInt(numericValue, 10)
  if (num > maxAmount) return maxAmount.toLocaleString()
  return num.toLocaleString()
}

/**
 * 수수료율 소수 둘째자리까지 표시, 끝자리 0 제거
 * 예: 2 → "2", 2.5 → "2.5", 2.25 → "2.25", 2.00 → "2"
 */
export function formatFeePercent(value) {
  const num = Number(value)
  if (!Number.isFinite(num)) return String(value)
  return num.toFixed(2).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '')
}
