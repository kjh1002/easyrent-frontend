import React from 'react'

import brand from '@brand'

import dotIcon from '@img/benefit/dotIcon.svg'

import '../../styles/policy/FooterPolicy.css'

export default function FooterPolicy() {
  return (
    <div className='policy-noticeSection'>
      <p className='policy-noticeTitle'>약관 관련 문의</p>
      <div className='policy-noticeList'>
        <div className='policy-notice'>
          <img className='policy-noticeIcon' src={dotIcon} alt="" />
          <p className='policy-noticeText'>약관에 대한 문의사항이 있으시면 고객센터로 연락 주시기 바랍니다</p>
        </div>
      </div>
      <div className='policy-info'>
        <div className='info-container'>
          <p className='container-title'>버전</p>
          <p className='container-description'>{brand.version}</p>
        </div>
        <div className='info-container'>
          <p className='container-title'>최종 업데이트</p>
          <p className='container-description'>{brand.lastUpdated}</p>
        </div>
        <div className='info-container'>
          <p className='container-title'>제공자</p>
          <p className='container-description'>{brand.company.provider}</p>
        </div>
        <div className='info-container'>
          <p className='container-title'>사업자 등록번호</p>
          <p className='container-description'>{brand.company.bizNumber}</p>
        </div>
      </div>
    </div>
  )
}
