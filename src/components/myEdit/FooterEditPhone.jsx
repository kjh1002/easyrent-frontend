import React from 'react'

import dotIcon from '@img/benefit/dotIcon.svg'

import '../../styles/myEdit/FooterMyEdit.css'

export default function FooterEditPhone() {
  return (
    <div className='myEdit-noticeSection'>
      <p className='myEdit-noticeTitle'>휴대폰 번호 변경 안내</p>
      <div className='myEdit-noticeList'>
        <div className='myEdit-notice'>
          <img className='myEdit-noticeIcon' src={dotIcon} alt="" />
          <p className='myEdit-noticeText'>휴대폰 번호 변경을 위해 문자 인증이 필요합니다</p>
        </div>
        <div className='myEdit-notice'>
          <img className='myEdit-noticeIcon' src={dotIcon} alt="" />
          <p className='myEdit-noticeText'>본인 명의의 휴대폰 번호를 입력해주세요</p>
        </div>
      </div>
    </div>
  )
}
