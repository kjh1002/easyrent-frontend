/**
 * 국가코드(82)가 붙은 전화번호를 국내 형식(0XX)으로 정규화
 * 예: 821012345678 → 01012345678
 * @param {string} phone
 * @returns {string} 숫자만 포함된 국내 전화번호
 */
export function normalizePhoneNumber(phone) {
  if (!phone || typeof phone !== 'string') return ''
  const digits = phone.replace(/\D/g, '')
  if (digits.startsWith('82')) return '0' + digits.slice(2)
  return digits
}
