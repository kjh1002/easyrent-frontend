import React, { useState } from 'react'
import { loginWithKakao, loginWithNaver } from '../../js/apis/user/login'
import kakaoLogin from '@img/auth/kakaoLogin.svg'
import naverLogin from '@img/auth/naverLogin.svg'
import '../../styles/auth/ButtonSocialLogin.css'

export default function ButtonSocialLogin() {
  const [isLoading, setIsLoading] = useState(false)

  // OAuth 인증 URL로 리다이렉트 (백엔드 콜백 → JWT 쿠키 설정 → 프론트(/)로 리다이렉트)
  const handleKakaoLogin = async () => {
    if (isLoading) return
    setIsLoading(true)
    try {
      await loginWithKakao()
    } catch (err) {
      console.error('카카오 로그인 요청 실패:', err)
      setIsLoading(false)
    }
  }

  const handleNaverLogin = async () => {
    if (isLoading) return
    setIsLoading(true)
    try {
      await loginWithNaver()
    } catch (err) {
      console.error('네이버 로그인 요청 실패:', err)
      setIsLoading(false)
    }
  }

  return (
    <div className='button-section'>
      <button
        className='section-kakao'
        onClick={handleKakaoLogin}
        disabled={isLoading}
        type='button'
      >
        <img src={kakaoLogin} alt='카카오 로그인' />
      </button>
      <button
        className='section-naver'
        onClick={handleNaverLogin}
        disabled={isLoading}
        type='button'
      >
        <img src={naverLogin} alt='네이버 로그인' />
      </button>
    </div>
  )
}
