import React from 'react'

import dotIcon from '@img/benefit/dotIcon.svg'

import '../../styles/myDetail/FooterMyDetail.css'

export default function FooterMyDetail() {
  return (
    <div className='myDetail-noticeSection'>
      <p className='myDetail-noticeTitle'>유의사항</p>
      <div className='myDetail-noticeList'>
        <div className='myDetail-notice'>
          <img className='myDetail-noticeIcon' src={dotIcon} alt="" />
          <p className='myDetail-noticeText'>개인정보는 안전하게 보호 됩니다</p>
        </div>
        <div className='myDetail-notice'>
          <img className='myDetail-noticeIcon' src={dotIcon} alt="" />
          <p className='myDetail-noticeText'>월세 결제 및 서비스 이용 목적으로만 사용됩니다</p>
        </div>
        <div className='myDetail-notice'>
          <img className='myDetail-noticeIcon' src={dotIcon} alt="" />
          <p className='myDetail-noticeText'>정보수정이 필요하신 경우 각 항목을 선택해주세요</p>
        </div>
      </div>
    </div>
  )
}
