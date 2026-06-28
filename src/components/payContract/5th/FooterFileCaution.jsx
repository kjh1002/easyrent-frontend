import React from 'react'

import dotIcon from '@img/benefit/dotIcon.svg'

import '../../../styles/payContract/5th/FooterFifth.css'

export default function FooterFileCaution() {
  return (
    <div className='footerFifth-noticeSection'>
      <p className='footerFifth-noticeTitle'>촬영 시 주의사항</p>
      <div className='footerFifth-noticeList'>
        <div className='footerFifth-notice'>
          <img className='footerFifth-noticeIcon' src={dotIcon} alt="" />
          <p className='footerFifth-noticeText'>계약서 전체가 선명하게 보이도록 촬영해주세요</p>
        </div>
        <div className='footerFifth-notice'>
          <img className='footerFifth-noticeIcon' src={dotIcon} alt="" />
          <p className='footerFifth-noticeText'>임대인, 임차인, 월세 금액, 계약 기간이 명확해야 합니다</p>
        </div>
        <div className='footerFifth-notice'>
          <img className='footerFifth-noticeIcon' src={dotIcon} alt="" />
          <p className='footerFifth-noticeText'>여러 페이지인 경우 모두 업로드해주세요</p>
        </div>
      </div>
    </div>
  )
}
