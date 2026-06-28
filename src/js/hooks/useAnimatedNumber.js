import { useState, useEffect, useRef } from 'react'

export default function useAnimatedNumber(targetValue, duration = 300, decimals = 0) {
  const [displayValue, setDisplayValue] = useState(targetValue)
  const animationRef = useRef(null)
  const startValueRef = useRef(targetValue)
  const startTimeRef = useRef(null)

  useEffect(() => {
    if (targetValue === displayValue) return

    startValueRef.current = displayValue
    startTimeRef.current = performance.now()

    const roundValue = (value) => {
      if (decimals === 0) return Math.round(value)
      const factor = Math.pow(10, decimals)
      return Math.round(value * factor) / factor
    }

    const animate = (currentTime) => {
      const elapsed = currentTime - startTimeRef.current
      const progress = Math.min(elapsed / duration, 1)

      // easeOutCubic for smooth deceleration
      const easeProgress = 1 - Math.pow(1 - progress, 3)

      const currentValue = roundValue(
        startValueRef.current + (targetValue - startValueRef.current) * easeProgress
      )

      setDisplayValue(currentValue)

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate)
      }
    }

    animationRef.current = requestAnimationFrame(animate)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [targetValue, duration, decimals])

  return displayValue
}
