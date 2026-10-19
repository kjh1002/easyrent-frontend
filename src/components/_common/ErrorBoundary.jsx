import { Component } from 'react'
import ErrorState from './ErrorState'

/**
 * 앱 전역 에러 경계.
 *
 * 이게 없으면 렌더 중 예외가 하나만 나도 React 가 트리 전체를 언마운트해 "흰 화면"이 된다.
 * (특히 월세 등록/재등록 플로우처럼 단계가 많은 화면에서 중간에 흰 화면으로 보이던 증상의 방어막.)
 *
 * 오류 상세는 개발 환경에서만 표시한다.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null, info: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    this.setState({ info })
    // 콘솔에도 남긴다(F12 → Console). 원격 로깅이 붙으면 여기서 전송.
    // eslint-disable-next-line no-console
    console.error('[ErrorBoundary]', error, info?.componentStack)
  }

  render() {
    if (!this.state.error) return this.props.children

    // 헤더가 없는 화면이라 같은 오류가 반복될 때의 탈출구로 홈 링크를 둔다.
    return (
      <ErrorState text='일시적인 오류가 발생했어요.'>
        <a className='errorState-link' href='/'>홈으로 가기</a>
      </ErrorState>
    )
  }
}
