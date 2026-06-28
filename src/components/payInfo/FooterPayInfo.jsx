import React from 'react'

import dotIcon from '@img/benefit/dotIcon.svg'

import '../../styles/payInfo/FooterPayInfo.css'

export default function FooterPayInfo() {
  return (
    <div className='payInfo-noticeSection'>
      <p className='payInfo-noticeTitle'>결제 설정</p>
      <div className='payInfo-noticeList'>
        <div className='payInfo-notice'>
          <img className='payInfo-noticeIcon' src={dotIcon} alt="" />
          <p className='payInfo-noticeText'>결제 완료 시 즉시 알림</p>
        </div>
      </div>
    </div>
  )
}
