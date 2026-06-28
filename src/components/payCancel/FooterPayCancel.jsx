import React from 'react'

import dotIcon from '@img/benefit/dotIcon.svg'

import '../../styles/payFail/FooterPayFail.css'

export default function FooterPayCancel() {
  return (
    <div className='payFail-noticeSection'>
      <p className='payFail-noticeTitle'>결제가 계속 실패하나요?</p>
      <div className='payFail-noticeList'>
        <div className='payFail-notice'>
          <img className='payFail-noticeIcon' src={dotIcon} alt="" />
          <p className='payFail-noticeText'>카드 한도를 확인해주세요</p>
        </div>
        <div className='payFail-notice'>
          <img className='payFail-noticeIcon' src={dotIcon} alt="" />
          <p className='payFail-noticeText'>카드사에 문의해보세요</p>
        </div>
        <div className='payFail-notice'>
          <img className='payFail-noticeIcon' src={dotIcon} alt="" />
          <p className='payFail-noticeText'>다른 카드로 시도해보세요</p>
        </div>
      </div>
    </div>
  )
}
