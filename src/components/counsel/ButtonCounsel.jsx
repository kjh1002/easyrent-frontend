import React from 'react'

import callIcon from '@img/my/callIcon.svg'
import emailIcon from '@img/my/emailIcon.svg'
import kakaoIcon from '@img/my/kakaoIcon.svg'

import '../../styles/counsel/ButtonCounsel.css'

export default function ButtonCounsel({ onButtonClick }) {
  return (
    <div className='counsel-buttonCounsel'>
      <div className='buttonCounsel-text'>
        <p className='text-title'>1:1 문의</p>
        <p className='text-description'>상담 시간 : 평일 9:00 ~ 18:00 (주말/공휴일 제외)</p>
      </div>
      <div className='buttonCounsel-buttonList'>
        <div className='buttonList-button email' onClick={() => onButtonClick('email')}>
          <img className='button-icon' src={emailIcon} alt="" />
          <p className='button-text'>이메일 문의</p>
        </div>
        <div className='buttonList-button kakao' onClick={() => onButtonClick('kakao')}>
          <img className='button-icon' src={kakaoIcon} alt="" />
          <p className='button-text'>카카오톡 상담</p>
        </div>
      </div>
    </div>
  )
}
