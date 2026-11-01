import React from 'react'

import dotIcon from '@img/benefit/dotIcon.svg'

import '../../styles/counsel/FooterCounsel.css'

export default function FooterCounsel() {
  return (
    <div className='counsel-noticeSection'>
      <p className='counsel-noticeTitle'>고객센터 운영시간</p>
      <div className='counsel-noticeList'>
        <div className='counsel-notice'>
          <img className='counsel-noticeIcon' src={dotIcon} alt="" />
          <p className='counsel-noticeText'>전화번호 : 02-6239-7035</p>
        </div>
        <div className='counsel-notice'>
          <img className='counsel-noticeIcon' src={dotIcon} alt="" />
          <p className='counsel-noticeText'>평일 : 09:00 ~ 18:00</p>
        </div>
        <div className='counsel-notice'>
          <img className='counsel-noticeIcon' src={dotIcon} alt="" />
          <p className='counsel-noticeText'>점심시간 : 12:00 ~ 13:00</p>
        </div>
        <div className='counsel-notice'>
          <img className='counsel-noticeIcon' src={dotIcon} alt="" />
          <p className='counsel-noticeText'>주말 및 공휴일 휴무</p>
        </div>
      </div>
    </div>
  )
}
