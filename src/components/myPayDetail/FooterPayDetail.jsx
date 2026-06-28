import React from 'react'

import dotIcon from '@img/benefit/dotIcon.svg'

import '../../styles/myPayDetail/FooterPayDetail.css'

export default function FooterPayDetail() {
  return (
    <div className='payDetail-noticeSection'>
      <p className='payDetail-noticeTitle'>결제 내역 안내</p>
      <div className='payDetail-noticeList'>
        <div className='payDetail-notice'>
          <img className='payDetail-noticeIcon' src={dotIcon} alt="" />
          <p className='payDetail-noticeText'>본 결제 내역은 언제든지 다시 확인하실 수 있습니다</p>
        </div>
        <div className='payDetail-notice'>
          <img className='payDetail-noticeIcon' src={dotIcon} alt="" />
          <p className='payDetail-noticeText'>영수증이 필요하신 경우 고객센터로 문의해주세요</p>
        </div>
      </div>
    </div>
  )
}
