import React, { useState } from 'react'
import { useLocation } from 'react-router'
import HeaderSimple from '../components/_common/HeaderSimple'
import TabPayHistory from '../components/myPayHistory/TabPayHistory'
import PayHistoryContent from '../components/myPayHistory/PayHistoryContent'

import '../styles/myPayHistory/PayHistory.css'

export default function MyPayHistory() {
  const location = useLocation()
  // 홈 배너 -> 결제 상세 -> 결제 내역 플로우에서는 뒤로가기를 홈으로 (기본은 마이페이지)
  const backUrl = location.state?.from === 'home' ? '/' : '/my'
  const [activeTab, setActiveTab] = useState('all')
  
  return (
    <div className='payHistory'>
      <HeaderSimple title='결제 내역' url={backUrl}/>
      <TabPayHistory activeTab={activeTab} onTabChange={setActiveTab}/>
      <PayHistoryContent filter={activeTab} />
    </div>
  )
}
