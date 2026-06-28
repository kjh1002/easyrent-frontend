const EMAIL_DISPLAY_PREFIX_LENGTH = 10

/**
 * 소셜 로그인 등에서 전달된 이메일이 유효한지 검사
 * .local 도메인처럼 실제 이메일로 사용할 수 없는 경우 false 반환
 * @param {string} email
 * @returns {boolean}
 */
export function isValidInitialEmail(email) {
  if (!email || typeof email !== 'string') return false
  if (email.endsWith('.local')) return false
  return true
}

/**
 * 이메일 표시용 축약: 앞 10글자 + … + @도메인
 * 예: Aahshsahajdwadsad@naver.com → Aahshsahaj…@naver.com
 * @param {string} email
 * @returns {string}
 */
export function formatEmailDisplay(email) {
  if (!email || typeof email !== 'string') return ''
  const atIndex = email.indexOf('@')
  if (atIndex === -1) {
    return email.length <= EMAIL_DISPLAY_PREFIX_LENGTH
      ? email
      : email.slice(0, EMAIL_DISPLAY_PREFIX_LENGTH) + '…'
  }
  const localPart = email.slice(0, atIndex)
  const domainPart = email.slice(atIndex)
  if (localPart.length <= EMAIL_DISPLAY_PREFIX_LENGTH) return email
  return localPart.slice(0, EMAIL_DISPLAY_PREFIX_LENGTH) + '…' + domainPart
}
