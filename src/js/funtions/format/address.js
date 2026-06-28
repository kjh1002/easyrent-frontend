export function truncateMiddle(str, maxLength = 15) {
  if (str.length <= maxLength) return str
  const half = Math.floor((maxLength - 3) / 2)
  return str.slice(0, half) + '...' + str.slice(str.length - half)
}
