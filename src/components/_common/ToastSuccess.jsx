import { useState, useEffect, useRef } from 'react'
import iconCheckCircle from '@img/toast/greenCheckIcon.svg'

import '../../styles/_common/Toast.css'

export default function ToastSuccess({ trigger, duration = 2000, text}) {
  const [isVisible, setIsVisible] = useState(false)
  const [isHiding, setIsHiding] = useState(false)
  const [animationKey, setAnimationKey] = useState(0)
  const hideTimerRef = useRef(null)
  const animationTimerRef = useRef(null)

  useEffect(() => {
    // 초기 마운트 시(trigger가 0)에는 토스트를 표시하지 않음
    if (trigger === 0) return

    // 이전 타이머들 취소
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current)
    if (animationTimerRef.current) clearTimeout(animationTimerRef.current)

    setIsVisible(true)
    setIsHiding(false)
    setAnimationKey((prev) => prev + 1)

    // duration 후에 숨기기 시작
    hideTimerRef.current = setTimeout(() => {
      setIsHiding(true)
      // 애니메이션 완료 후 완전히 숨김
      animationTimerRef.current = setTimeout(() => {
        setIsVisible(false)
        setIsHiding(false)
      }, 300)
    }, duration)

    return () => {
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current)
      if (animationTimerRef.current) clearTimeout(animationTimerRef.current)
    }
  }, [trigger, duration])

  if (!isVisible) return null

  return (
    <div key={animationKey} className={`toast ${isHiding ? 'hiding' : ''}`}>
      <img className='toast-icon' src={iconCheckCircle} alt='' />
      <p className='toast-text'>{text}</p>
    </div>
  )
}
