/**
 * 로그인 화면(/login)
 * - 카카오 로그인
 * - 네이버 로그인
 *
 * OAuth 플로우: 버튼 클릭 → 백엔드 인증 URL로 리다이렉트 → 카카오/네이버 로그인
 * → 백엔드 콜백 → JWT 쿠키 설정 → 프론트(/)로 리다이렉트
 *
 * - 관련 api: src/js/apis/user/login.js
 */
import React from 'react'
import ButtonSocialLogin from '../../components/auth/ButtonSocialLogin'
import iconLogo from '@img/header/iconLogo.svg'

import '../../styles/auth/Auth.css'

export default function Auth() {
  return (
    <div className='auth'>
      <div className='auth-content'>
        <div className='content-title'>
          <img className='title-logo' src={iconLogo} alt="" />
          <div className='title-slogan'>
            <p className='slogan-highlight'>월세, 카드</p>
            <p className='slogan-normal'>로 내는 가장 쉬운 방법</p>
          </div>
          <p className='title-sub'>By. 신영에스엘피</p>
        </div>

        <div className='auth-buttons'>
          <hr className='buttons-divider' />
          <ButtonSocialLogin />
        </div>
      </div>
    </div>
  )
}
