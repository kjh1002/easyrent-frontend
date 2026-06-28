/**
 * 혜택 화면(/benefit)
 * - 포인트/쿠폰 카드 그룹
 * - 이벤트 목록
 *
 * - 필요 api
 * 1. 포인트 조회
 * 2. 쿠폰 목록 조회
 * 3. 이벤트 목록 조회
 *
 * - 관련 api 파일
 *  src/js/apis/user/point.js
 *  src/js/apis/ad/notification.js
 */
import React from 'react'
import Header from '../components/_common/Header'
import NavigationBar from '../components/_common/NavigationBar'
import CardGroup from '../components/benefit/CardGroup'
import EventGroup from '../components/benefit/EventGroup'
import benefitBg from '@img/benefit/benefitBg.svg'
import benefitBgWide from '@img/benefit/benefitBgWide.svg'

import '../styles/benefit/Benefit.css'

export default function Benefit() {
  return (
    <div className='benefit'>
      <Header />
      <div className='benefit-content'>
        <picture className='benefit-bg'>
          <source srcSet={benefitBgWide} media='(min-width: 690px)' />
          <img src={benefitBg} alt='' />
        </picture>
        <div className='benefit-title'>
          <p className='title-name'>혜택존</p>
          <p className='title-desciption'>다양한 혜택과 이벤트를 놓치지 마세요</p>
        </div>
        <CardGroup />
        <EventGroup />
      </div>
      <NavigationBar />
    </div>
  )
}
