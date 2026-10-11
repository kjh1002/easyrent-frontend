import React from 'react'

import imgBannerBg from '@img/home/banner-bg.svg'

import '../../styles/invite/BenefitInvite.css'

export default function BenefitInvite() {
  return (
    <div className='invite-benefitInvite'>
      <img src={imgBannerBg} alt='' className='invite-bg' />
      <div className='invite-benefitContainer'>
        <p className='invite-benefitTitle'>친구 초대하고 혜택 받기</p>
        <div className='invite-benefitList'>
          <div className='invite-benefitItem'>
            <span className='invite-benefitLabel'>초대받은 친구</span>
            <span className='invite-benefitText'>수수료 1% 할인 쿠폰 지급</span>
          </div>
          <div className='invite-benefitItem'>
            <span className='invite-benefitLabel'>초대한 나</span>
            <span className='invite-benefitText'>친구가 첫 결제를 마치면 2,000P 적립</span>
          </div>
        </div>
      </div>
    </div>
  )
}
