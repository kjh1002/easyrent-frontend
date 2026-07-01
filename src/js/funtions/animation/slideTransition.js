/**
 * 슬라이드 전환 애니메이션
 * @param {Object} params
 * @param {React.RefObject} params.contentRef - 애니메이션 적용할 요소의 ref
 * @param {string} params.direction - 'next' 또는 'back'
 * @param {Function} params.onMidpoint - 애니메이션 중간 지점에서 실행할 콜백 (예: 상태 변경)
 * @param {Function} params.onComplete - 애니메이션 완료 후 실행할 콜백
 * @param {number} params.duration - 애니메이션 지속 시간 (ms), 기본값 300
 */
export const slideTransition = ({
  contentRef,
  direction,
  onMidpoint,
  onComplete,
  duration = 300
}) => {
  const content = contentRef.current
  if (!content) return

  const allClasses = ['slide-out-left', 'slide-out-right', 'slide-in-right', 'slide-in-left']
  if (allClasses.some(cls => content.classList.contains(cls))) return

  const outClass = direction === 'next' ? 'slide-out-left' : 'slide-out-right'
  const inClass = direction === 'next' ? 'slide-in-right' : 'slide-in-left'

  content.classList.add(outClass)

  setTimeout(() => {
    if (onMidpoint) onMidpoint()
    content.classList.remove(outClass)
    content.classList.add(inClass)

    setTimeout(() => {
      content.classList.remove(inClass)
      if (onComplete) onComplete()
    }, duration)
  }, duration)
}

/**
 * 터치 슬라이드 이벤트 등록
 * 수평 스와이프 시 수직 스크롤을 차단하고, onNext/onPrev 콜백을 호출
 * @param {Object} params
 * @param {HTMLElement} params.el - 터치 이벤트를 등록할 요소
 * @param {Function} params.onNext - 다음 슬라이드 콜백
 * @param {Function} params.onPrev - 이전 슬라이드 콜백
 * @param {Function} params.onStart - 터치 시작 콜백 (힌트 애니메이션 중단 등)
 * @param {number} params.threshold - 스와이프 판정 거리 (px), 기본값 25
 * @returns {Function} cleanup - 이벤트 리스너 해제 함수
 */
export const touchSlide = ({ el, onNext, onPrev, onStart, threshold = 25 }) => {
  if (!el) return () => {}

  let startX = 0
  let startY = 0
  let endX = 0
  let swiping = false

  const onTouchStart = (e) => {
    startX = e.touches[0].clientX
    startY = e.touches[0].clientY
    endX = e.touches[0].clientX
    swiping = false
    if (onStart) onStart()
  }

  const onTouchMove = (e) => {
    endX = e.touches[0].clientX
    const diffX = Math.abs(startX - endX)
    const diffY = Math.abs(startY - e.touches[0].clientY)

    if (diffX > diffY && diffX > 10) {
      swiping = true
      e.preventDefault()
    }
  }

  const onTouchEnd = () => {
    if (!swiping) return
    const diff = startX - endX

    if (diff > threshold) {
      onNext()
    } else if (diff < -threshold) {
      onPrev()
    }
  }

  el.addEventListener('touchstart', onTouchStart, { passive: true })
  el.addEventListener('touchmove', onTouchMove, { passive: false })
  el.addEventListener('touchend', onTouchEnd, { passive: true })

  return () => {
    el.removeEventListener('touchstart', onTouchStart)
    el.removeEventListener('touchmove', onTouchMove)
    el.removeEventListener('touchend', onTouchEnd)
  }
}

/**
 * 자동 슬라이드 전환 시작
 * @param {Object} params
 * @param {React.RefObject} params.contentRef - 애니메이션 적용할 요소의 ref
 * @param {number} params.length - 슬라이드 총 개수
 * @param {Function} params.onNext - 다음 슬라이드로 이동하는 콜백
 * @param {number} params.interval - 전환 간격 (ms), 기본값 3000
 * @param {number} params.duration - 슬라이드 애니메이션 시간 (ms), 기본값 300
 * @returns {Function} cleanup - 인터벌 해제 함수
 */
export const autoSlide = ({ contentRef, length, onNext, interval = 3000, duration = 300 }) => {
  if (length <= 1) return () => {}

  const id = setInterval(() => {
    slideTransition({
      contentRef,
      direction: 'next',
      onMidpoint: onNext,
      duration,
    })
  }, interval)

  return () => clearInterval(id)
}
