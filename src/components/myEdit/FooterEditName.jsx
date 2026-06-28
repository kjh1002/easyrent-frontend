import React from 'react'

import dotIcon from '@img/benefit/dotIcon.svg'

import '../../styles/myEdit/FooterMyEdit.css'

export default function FooterEditName() {
  return (
    <div className='myEdit-noticeSection'>
      <p className='myEdit-noticeTitle'>이름 변경 안내</p>
      <div className='myEdit-noticeList'>
        <div className='myEdit-notice'>
          <img className='myEdit-noticeIcon' src={dotIcon} alt="" />
          <p className='myEdit-noticeText'>실명으로 입력해주세요. 입력하신 이름은 월세 송금 시 사용됩니다</p>
        </div>
        <div className='myEdit-notice'>
          <img className='myEdit-noticeIcon' src={dotIcon} alt="" />
          <p className='myEdit-noticeText'>통장 표시 이름 설정 시, 임대인의 통장에는 별도로 지정된 이름으로 표시됩니다</p>
        </div>
      </div>
    </div>
  )
}
