import React from 'react'

import '../../styles/invite/StatusInvite.css'

export default function StatusInvite({ totalInvited, earnedPoints }) {
  return (
    <div className='invite-statusSection'>
      <p className='invite-statusTitle'>초대 현황</p>
      <div className='invite-statusList'>
        <div className='invite-statusItem'>
          <span className='invite-statusLabel'>총 초대 인원</span>
          <span className='invite-statusValue'>{totalInvited}명</span>
        </div>
        <hr className='invite-divider' />
        <div className='invite-statusItem'>
          <span className='invite-statusLabel'>적립 포인트</span>
          <span className='invite-statusValue'>{earnedPoints.toLocaleString()}P</span>
        </div>
      </div>
    </div>
  )
}
