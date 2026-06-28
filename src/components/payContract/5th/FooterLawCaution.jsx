import React from 'react'
import brand from '@brand'

import dotIcon from '@img/benefit/dotIcon.svg'

import '../../../styles/payContract/5th/FooterFifth.css'

export default function FooterLawCaution() {
  return (
    <div className='footerFifth-noticeSection'>
      <p className='footerFifth-noticeTitle'>법적 고지사항</p>
      <div className='footerFifth-noticeList'>
        <div className='footerFifth-notice'>
          <p className='footerFifth-noticeText'>
            제출하신 계약서 및 문서는 월세 카드 서비스 운영을 위해 수집할 뿐,
            {brand.shortName}는 계약서의 진위 여부 및 사실 여부 및 사실 여부에 대해서는 법적 의무를 가지지 않습니다.
            제출된 서류의 정확성과 진실성에 대한 책임은 이용자에게 있습니다.
          </p>
        </div>
      </div>
    </div>
  )
}
