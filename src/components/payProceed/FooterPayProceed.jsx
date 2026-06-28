import React from 'react'
import brand from '@brand'

import dotIcon from '@img/benefit/dotIcon.svg'
import iconCheckBlue from '@img/pay/iconCheckBlue.svg'
import iconCheckGray from '@img/pay/iconCheckGray.svg'

import '../../styles/payProceed/FooterPayProceed.css'

export default function FooterPayProceed({ isAgreed, onToggleAgree }) {
  return (
    <div className='payProceed-noticeSection'>
      <p className='payProceed-noticeTitle green'>안전한 결제</p>
      <div className='payProceed-noticeList'>
        <div className='payProceed-notice'>
          <img className='payProceed-noticeIcon' src={dotIcon} alt="" />
          <p className='payProceed-noticeText'>{brand.shortName}는 다날 PG를 통해 안전하게 결제를 진행합니다</p>
        </div>
        <div className='payProceed-notice'>
          <img className='payProceed-noticeIcon' src={dotIcon} alt="" />
          <p className='payProceed-noticeText'>카드 정보는 저장되지 않으며, 모든 거래는 암호화되어 처리됩니다</p>
        </div>
      </div>
      <p className='payProceed-noticeTitle red'>결제 전 확인사항</p>
      <div className='payProceed-noticeList'>
        <div className='payProceed-notice'>
          <img className='payProceed-noticeIcon' src={dotIcon} alt="" />
          <p className='payProceed-noticeText'>결제 정보를 다시 한번 확인해주세요</p>
        </div>
        <div className='payProceed-notice'>
          <img className='payProceed-noticeIcon' src={dotIcon} alt="" />
          <p className='payProceed-noticeText'>결제 후 취소는 고객센터를 통해 가능합니다</p>
        </div>
      </div>
      <hr className='noticeSection-divider' />
      <div className='noticeSection-select' onClick={onToggleAgree}>
        <div className='select-title'>
          <p className='title-text'>결제 진행에 동의합니다</p>
          <img className='title-icon' src={isAgreed ? iconCheckBlue : iconCheckGray} alt="" />
        </div>
        <p className='select-desciption'>전자금융거래 이용약관, 개인정보 처리방침에 동의하며,<br /> 결제 정보가 정확함을 확인합니다</p>
      </div>
    </div>
  )
}
