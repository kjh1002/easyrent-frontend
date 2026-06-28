import React from 'react'

import dotIcon from '@img/benefit/dotIcon.svg'

import '../../styles/myEdit/FooterMyEdit.css'

export default function FooterEditEmail() {
  return (
    <div className='myEdit-noticeSection'>
      <p className='myEdit-noticeTitle'>이메일 변경 안내</p>
      <div className='myEdit-noticeList'>
        <div className='myEdit-notice'>
          <img className='myEdit-noticeIcon' src={dotIcon} alt="" />
          <p className='myEdit-noticeText'>이메일은 계정 찾기, 알림 수신 등에 사용됩니다</p>
        </div>
        <div className='myEdit-notice'>
          <img className='myEdit-noticeIcon' src={dotIcon} alt="" />
          <p className='myEdit-noticeText'>정확한 이메일을 입력해주세요</p>
        </div>
      </div>
    </div>
  )
}
