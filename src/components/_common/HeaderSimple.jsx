import { useNavigate } from 'react-router-dom'

import iconBack from '@img/signUp/iconBack.svg'

import '../../styles/_common/HeaderSimple.css'

/**
 * 공용 심플 헤더.
 * @param {string} [title=''] 가운데 표시할 제목
 * @param {string|null} [url=null] 뒤로가기 클릭 시 이동할 경로. onBack 이 우선
 * @param {Function} [onBack] 커스텀 뒤로가기 핸들러 (인트로 슬라이드 단계 처리 등)
 * @param {Function} [onSkip] 제공 시 우측에 '건너뛰기' 버튼 표시
 */
export default function HeaderSimple({ title = '', url = null, onBack, onSkip }) {
  const navigate = useNavigate()

  const handleBack = () => {
    if (onBack) {
      onBack()
      return
    }
    if (url) navigate(url)
    else navigate(-1)
  }

  return (
    <header className='headerSimple'>
      <button className='headerSimple-back' onClick={handleBack}>
        <img className='back-image' src={iconBack} alt='뒤로가기' />
      </button>
      <div className='headerSimple-title'>
        <span className='title-text'>{title}</span>
      </div>
      {onSkip && (
        <button
          type='button'
          className='headerSimple-readAll'
          style={{ color: '#8a8a8a' }}
          onClick={onSkip}
        >
          건너뛰기
        </button>
      )}
    </header>
  )
}
