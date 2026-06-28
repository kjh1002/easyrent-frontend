import React from 'react'

import dotIcon from '@img/benefit/dotIcon.svg'

import '../../styles/myEdit/FooterMyEdit.css'

export default function FooterEditBirth() {
  return (
    <div className='myEdit-noticeSection'>
      <p className='myEdit-noticeTitle'>생년월일 변경 안내</p>
      <div className='myEdit-noticeList'>
        <div className='myEdit-notice'>
          <img className='myEdit-noticeIcon' src={dotIcon} alt="" />
          <p className='myEdit-noticeText'>생년월일은 본인 확인 및 연령 인증에 사용됩니다</p>
        </div>
        <div className='myEdit-notice'>
          <img className='myEdit-noticeIcon' src={dotIcon} alt="" />
          <p className='myEdit-noticeText'>생년월일은 신중하게 변경해주세요</p>
        </div>
        <div className='myEdit-notice'>
          <img className='myEdit-noticeIcon' src={dotIcon} alt="" />
          <p className='myEdit-noticeText'>잘못된 정보 입력 시 서비스 이용에 제한이 있을 수 있습니다</p>
        </div>
        <div className='myEdit-notice'>
          <img className='myEdit-noticeIcon' src={dotIcon} alt="" />
          <p className='myEdit-noticeText' style={{color: '#ef1c42'}}>만 19세 이상만 서비스를 이용할 수 있습니다</p>
        </div>
      </div>
    </div>
  )
}
