import { useEffect, useState } from 'react'

export function useAddressMaxLength() {
  const [maxLength, setMaxLength] = useState(() => Math.floor(window.innerWidth / 390 * 18))

  useEffect(() => {
    const handler = () => setMaxLength(Math.floor(window.innerWidth / 390 * 18))
    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [])

  return maxLength
}
