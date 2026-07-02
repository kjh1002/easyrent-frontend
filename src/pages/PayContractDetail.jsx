import React, { useState } from 'react'
import HeaderSimple from '../components/_common/HeaderSimple'

import '../styles/payContractDetail/PayContractDetail.css'
import ContentContractDetail from '../components/payContractDetail/ContentContractDetail'
import FooterContractDetail from '../components/payContractDetail/FooterContractDetail'
import NavigatorContractDetail from '../components/payContractDetail/NavigatorContractDetail'
import ToastFail from '../components/_common/ToastFail'

export default function PayContractDetail() {
  const [toastTrigger, setToastTrigger] = useState(0)
  const [isUnderReview, setIsUnderReview] = useState(false)
  const [contractData, setContractData] = useState(null)

  const handleShowToast = () => {
    setToastTrigger(prev => prev + 1)
  }

  return (
    <div className='payContractDetail'>
      <ToastFail trigger={toastTrigger} text={'검수가 완료되면 결제할 수 있어요'} />
      <HeaderSimple title='상세 내역' url='/'/>
      <ContentContractDetail onReviewStatusChange={setIsUnderReview} onContractDataChange={setContractData} />
      <FooterContractDetail />
      <NavigatorContractDetail isUnderReview={isUnderReview} onShowToast={handleShowToast} contractData={contractData} />
    </div>
  )
}

