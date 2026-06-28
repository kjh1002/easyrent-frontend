export const currentYear = new Date().getFullYear()

// 입력 날짜 검사
export const getMaxDays = (y, m) => {
  if (!y || !m) return 31
  return new Date(y, m, 0).getDate()
}

// 이메일 유효성 검사
export const validateEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

// 생일 유효성 검사
export const validateBirth = (year, month, day) => {
  const yearNum = parseInt(year, 10)
  const monthNum = parseInt(month, 10)
  const dayNum = parseInt(day, 10)
  const maxDays = getMaxDays(yearNum, monthNum)

  const isValidYear = year && yearNum >= 1900 && yearNum <= currentYear
  const isValidMonth = month && monthNum >= 1 && monthNum <= 12
  const isValidDay = day && dayNum >= 1 && dayNum <= maxDays

  const today = new Date()
  const birthDate = new Date(yearNum, monthNum - 1, dayNum)
  const age = today.getFullYear() - birthDate.getFullYear()
  const monthDiff = today.getMonth() - birthDate.getMonth()
  const dayDiff = today.getDate() - birthDate.getDate()
  const isAdult = age > 19 || (age === 19 && (monthDiff > 0 || (monthDiff === 0 && dayDiff >= 0)))

  return isValidYear && isValidMonth && isValidDay && isAdult
}
