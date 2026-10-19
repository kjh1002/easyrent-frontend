import React from 'react'

import brand from '@brand'

import '../../styles/policy/FooterPolicy.css'

export default function FooterPolicy() {
  return (
    <div className='policy-noticeSection'>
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
