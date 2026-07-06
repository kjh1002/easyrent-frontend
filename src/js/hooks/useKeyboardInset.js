import { useEffect, useState } from 'react'

/**
 * iOS Safari 키보드 대응 훅.
 *
 * 문제: iOS Safari는 소프트웨어 키보드가 올라와도 레이아웃 뷰포트를 리사이즈하지
 * 않고 콘텐츠 위에 키보드를 덮는다. 그래서 `position: fixed; bottom: 0` 바텀시트의
 * 버튼/입력창이 키보드 뒤(화면 밖)에 위치해 탭이 먹지 않는 현상이 생긴다.
 *
 * 해결: window.visualViewport로 키보드에 가려진 높이(inset)를 계산해 반환한다.
 * 이 값을 시트의 transform: translateY(-inset)에 적용하면 키보드 위로 밀려 올라온다.
 *
 * @returns {number} 키보드에 가려진 하단 높이(px). 키보드가 없으면 0.
 */
export function useKeyboardInset() {
  const [inset, setInset] = useState(0)

  useEffect(() => {
    const vv = window.visualViewport
    if (!vv) return

    const update = () => {
      // 레이아웃 뷰포트 하단 대비 visual viewport 하단이 얼마나 위에 있는지 = 키보드 높이
      const bottomGap = window.innerHeight - (vv.height + vv.offsetTop)
      // 반올림 오차/미세값은 무시
      setInset(bottomGap > 1 ? bottomGap : 0)
    }

    update()
    vv.addEventListener('resize', update)
    vv.addEventListener('scroll', update)
    return () => {
      vv.removeEventListener('resize', update)
      vv.removeEventListener('scroll', update)
    }
  }, [])

  return inset
}
