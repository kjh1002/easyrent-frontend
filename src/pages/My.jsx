/**
 * 마이페이지(/my)
 * - 사용자 프로필(이름, 이메일) 표시 및 상세 정보 이동
 * - 메뉴 목록(결제 내역, 고객센터, 약관 및 정책, 알림 설정, 로그아웃)
 * - 앱 버전 정보 표시
 *
 * - TODO
 * 1. 사용자 정보 조회 API 연동 필요 (현재 더미 데이터)
 * 2. 로그아웃 기능 구현 필요
 *
 * - 필요 api
 * 1. 사용자 정보 조회 (getUserInfo)
 *
 * - 관련 api 파일
 *  src/js/apis/user/info.js
 */
import React from 'react'
import brand from '@brand'
import Header from '../components/_common/Header'
import NavigationBar from '../components/_common/NavigationBar'
import UserInfo from '../components/my/UserInfo'
import ButtonListMy from '../components/my/ButtonListMy'

import '../styles/my/My.css'

export default function My() {
  return (
    <div className='my'>
      <Header />
      <div className='my-content'>
        <UserInfo />
        <ButtonListMy />
        <div className='content-version'>
          <p className='version-text'>앱 버전 {brand.version} · 최신 버전</p>
        </div>
      </div>
      <NavigationBar />
    </div>
  )
}
