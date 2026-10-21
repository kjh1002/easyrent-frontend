import React from 'react'

import callIcon from '@img/my/callIcon.svg'
import emailIcon from '@img/my/emailIcon.svg'

import '../../styles/counsel/ButtonCounsel.css'

export default function ButtonCounsel({ onButtonClick }) {
  return (
    <div className='counsel-buttonCounsel'>
      <div className='buttonCounsel-text'>
        <p className='text-title'>1:1 문의</p>
        <p className='text-description'>상담 시간 : 평일 09:00 ~ 18:00 (점심시간 12:00 ~ 13:00)</p>
      </div>
      <div className='buttonCounsel-buttonList'>
        <div className='buttonList-button email' onClick={() => onButtonClick('email')}>
          <img className='button-icon' src={emailIcon} alt="" />
          <p className='button-text'>이메일 문의</p>
        </div>
        <div className='buttonList-button phone' onClick={() => onButtonClick('phone')}>
          <img className='button-icon' src={callIcon} alt="" />
          <p className='button-text'>전화 문의</p>
        </div>
      </div>
    </div>
  )
}
