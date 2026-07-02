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
          <p className='payInfo-noticeText'>선택하신 납부일에 임대인 계좌로 송금돼요.</p>
        </div>
        <div className='payInfo-notice'>
          <img className='payInfo-noticeIcon' src={dotIcon} alt="" />
          <p className='payInfo-noticeText'>결제 취소는 납부일 전날 23:00까지 가능해요. 납부일 당일 결제·송금 건은 취소할 수 없어요.</p>
        </div>
        <div className='payInfo-notice'>
          <img className='payInfo-noticeIcon' src={dotIcon} alt="" />
          <p className='payInfo-noticeText'>납부일에 임박해 결제하면 선정산이 적용돼 수수료가 올라갈 수 있어요. <p className='detail'>자세히 보기</p></p>
        </div>
      </div>
    </div>
  )
}
