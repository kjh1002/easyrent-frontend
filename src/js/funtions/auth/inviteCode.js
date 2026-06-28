const STORAGE_KEY = 'inviteCode'

export function setStoredInviteCode(code) {
  try {
    localStorage.setItem(STORAGE_KEY, code)
  } catch (e) {
    // storage unavailable (private mode 등) → 무시
  }
}

export function getStoredInviteCode() {
  try {
    return localStorage.getItem(STORAGE_KEY) || ''
  } catch (e) {
    return ''
  }
}

export function clearStoredInviteCode() {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch (e) {
    // 무시
  }
}
