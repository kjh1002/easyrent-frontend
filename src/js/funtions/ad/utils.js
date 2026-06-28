// 리스트에서 랜덤으로 하나 선택
export const getRandomItem = (list) => {
  const randomIndex = Math.floor(Math.random() * list.length)
  return list[randomIndex]
}

// 슬라이더 설정 계산 (반복 횟수, 애니메이션 시간, 이동 비율)
export const calculateSliderSettings = (screenWidth, itemCount, options = {}) => {
  const {
    mobileCardWidth = 0.405, // vw 비율
    mobileGap = 0.021, // vw 비율
    tabletCardWidth = 152, // px
    tabletGap = 8, // px
    tabletBreakpoint = 690,
    pixelsPerSecond = 25,
  } = options

  if (itemCount === 0) {
    return { repeatCount: 3, animationDuration: 15, translatePercent: 33.33 }
  }

  const isTablet = screenWidth >= tabletBreakpoint
  const cardWidth = isTablet ? tabletCardWidth : screenWidth * mobileCardWidth
  const gap = isTablet ? tabletGap : screenWidth * mobileGap
  const cardWithGap = cardWidth + gap

  // 한 세트(API에서 받아온 원본 데이터)의 전체 너비
  const oneSetWidth = itemCount * cardWithGap

  // 화면 너비의 3배를 채우는데 필요한 세트 수 (무한 루프용)
  const setsNeeded = Math.ceil((screenWidth * 3) / oneSetWidth)
  const repeatCount = Math.max(3, setsNeeded)

  // 한 세트 이동 거리 (픽셀 단위)
  const translatePixels = oneSetWidth

  // 한 세트 이동에 필요한 시간 계산 (일정한 속도 유지)
  const animationDuration = oneSetWidth / pixelsPerSecond

  return { repeatCount, animationDuration, translatePixels }
}
