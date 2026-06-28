/**
 * 포인트 화면
 * - 포인트 내역 탭 (전체/적립/사용)
 * - 포인트 내역 목록
 *
 * - TODO
 *
 *
 * - 필요 api
 * 1. 포인트 내역 조회
 *
 * - 관련 api 파일
 *  src/js/apis/user/point.js
 */
import { useState } from 'react'
import HeaderSimple from '../components/_common/HeaderSimple'

import '../styles/point/Point.css'
import TabPoint from '../components/point/TabPoint'
import PointHistory from '../components/point/PointHistory'

export default function Point() {
  const [activeTab, setActiveTab] = useState('all')

  return (
    <div className='point'>
      <HeaderSimple title='적립 포인트 내역' />
      <TabPoint activeTab={activeTab} onTabChange={setActiveTab} />
      <PointHistory key={activeTab} filter={activeTab} />
    </div>
  )
}
