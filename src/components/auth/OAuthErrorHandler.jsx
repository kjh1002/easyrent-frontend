/**
 * OAuth 콜백 에러 처리
 * - 백엔드가 OAuth 실패 시 ?error=xxx&error_description=xxx 로 리다이렉트
 * - error_description은 ASCII만 전달 (Location 헤더 호환)
 */
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../../styles/_common/Toast.css'

const ERROR_MESSAGES = {
  OAUTH_FAILED: '소셜 로그인에 실패했습니다. 잠시 후 다시 시도해주세요.',
  oauth_failed: '소셜 로그인에 실패했습니다. 잠시 후 다시 시도해주세요.',
  missing_code: '인가 코드가 없습니다.',
}

export default function OAuthErrorHandler() {
  const navigate = useNavigate()
  const [errorMessage, setErrorMessage] = useState(null)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const error = params.get('error')
    const errorDescription = params.get('error_description')

    if (!error) return

    const message =
      ERROR_MESSAGES[error] ||
      ERROR_MESSAGES[errorDescription] ||
      errorDescription ||
      error ||
      '소셜 로그인에 실패했습니다.'
    setErrorMessage(message)

    // URL에서 에러 파라미터 제거
    params.delete('error')
    params.delete('error_description')
    const newSearch = params.toString()
    const newPath = newSearch ? `${window.location.pathname}?${newSearch}` : window.location.pathname
    navigate(newPath, { replace: true })

    // 3초 후 토스트 숨김
    const timer = setTimeout(() => setErrorMessage(null), 3000)
    return () => clearTimeout(timer)
  }, [navigate])

  if (!errorMessage) return null

  return (
    <div className='toast toast-error'>
      <p className='toast-text'>{errorMessage}</p>
    </div>
  )
}
