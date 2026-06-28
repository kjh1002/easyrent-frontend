import React from 'react'

import dotIcon from '@img/benefit/dotIcon.svg'

import '../../styles/payContractDetail/FooterContractDetail.css'

export default function FooterContractDetail() {
  return (
    <div className='contractDetail-noticeSection'>
      <p className='contractDetail-noticeTitle'>월세 정보 등록 완료 안내</p>
      <div className='contractDetail-noticeList'>
        <div className='contractDetail-notice'>
          <img className='contractDetail-noticeIcon' src={dotIcon} alt="" />
          <p className='contractDetail-noticeText'>결제 전 내용을 다시 한번 확인해주세요</p>
        </div>
      </div>
    </div>
  )
}
