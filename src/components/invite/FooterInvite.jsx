import React from 'react'
import brand from '@brand'

import dotIcon from '@img/benefit/dotIcon.svg'

import '../../styles/invite/FooterInvite.css'

export default function FooterInvite() {
  return (
    <div className='invite-noticeSection'>
      <p className='invite-noticeTitle'>유의사항</p>
      <div className='invite-noticeList'>
        <div className='invite-notice'>
          <img className='invite-noticeIcon' src={dotIcon} alt="" />
          <p className='invite-noticeText'>초대 인원은 친구가 가입 완료 후 첫 결제 시 집계됩니다</p>
        </div>
        <div className='invite-notice'>
          <img className='invite-noticeIcon' src={dotIcon} alt="" />
          <p className='invite-noticeText'>포인트는 친구의 첫 결제 완료 후 24시간 이내에 지급됩니다</p>
        </div>
        <div className='invite-notice'>
          <img className='invite-noticeIcon' src={dotIcon} alt="" />
          <p className='invite-noticeText'>부정한 방법으로 적립된 포인트는 회수할 수 있습니다</p>
        </div>
        <div className='invite-notice'>
          <img className='invite-noticeIcon' src={dotIcon} alt="" />
          <p className='invite-noticeText'>초대 혜택은 {brand.shortName}의 정책에 따라 변경될 수 있습니다</p>
        </div>
      </div>
    </div>
  )
}
