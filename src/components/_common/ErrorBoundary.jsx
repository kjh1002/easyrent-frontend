import { Component } from 'react'

/**
 * 앱 전역 에러 경계.
 *
 * 이게 없으면 렌더 중 예외가 하나만 나도 React 가 트리 전체를 언마운트해 "흰 화면"이 된다.
 * (특히 월세 등록/재등록 플로우처럼 단계가 많은 화면에서 중간에 흰 화면으로 보이던 증상의 방어막.)
 *
 * 폴백에서 에러 메시지와 컴포넌트 스택을 접이식으로 노출한다 — 프로덕션은 minify 되어 있어도
 * 어느 화면/컴포넌트에서 터졌는지 재현자가 바로 캡처해 전달할 수 있게 하기 위함이다.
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

  handleReset = () => {
    // 홈으로 새로 진입 — 깨진 상태를 초기화한다.
    window.location.assign('/')
  }

  render() {
    if (!this.state.error) return this.props.children

    const { error, info } = this.state
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '32px 20px',
          textAlign: 'center',
          gap: 16,
          fontFamily: 'inherit',
        }}
      >
        <p style={{ fontSize: 17, color: '#1a1a1a', fontWeight: 600 }}>
          일시적인 오류가 발생했어요
        </p>
        <p style={{ fontSize: 13, color: '#888', lineHeight: 1.5 }}>
          화면을 불러오는 중 문제가 생겼어요.
          <br />
          홈으로 돌아가 다시 시도해 주세요.
        </p>
        <button
          onClick={this.handleReset}
          style={{
            marginTop: 4,
            padding: '12px 28px',
            background: '#335FFF',
            color: '#fff',
            border: 'none',
            borderRadius: 10,
            fontSize: 14,
            cursor: 'pointer',
          }}
        >
          홈으로 돌아가기
        </button>

        <details style={{ marginTop: 12, maxWidth: 520, width: '100%', textAlign: 'left' }}>
          <summary style={{ fontSize: 12, color: '#aaa', cursor: 'pointer' }}>
            오류 상세 (개발용)
          </summary>
          <pre
            style={{
              marginTop: 8,
              padding: 12,
              background: '#f6f6f6',
              borderRadius: 8,
              fontSize: 11,
              color: '#c0392b',
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
              overflowX: 'auto',
            }}
          >
            {String(error?.stack || error?.message || error)}
            {info?.componentStack ? `\n\n--- component stack ---${info.componentStack}` : ''}
          </pre>
        </details>
      </div>
    )
  }
}
