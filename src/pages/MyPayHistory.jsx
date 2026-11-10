import React, { useState } from 'react'
import HeaderSimple from '../components/_common/HeaderSimple'
import TabPayHistory from '../components/myPayHistory/TabPayHistory'
import PayHistoryContent from '../components/myPayHistory/PayHistoryContent'

import '../styles/myPayHistory/PayHistory.css'

export default function MyPayHistory() {
  const [activeTab, setActiveTab] = useState('all')
  
  return (
    <div className='payHistory'>
      <HeaderSimple title='결제 내역' url='/my'/>
      <TabPayHistory activeTab={activeTab} onTabChange={setActiveTab}/>
      <PayHistoryContent filter={activeTab} />
    </div>
  )
}
