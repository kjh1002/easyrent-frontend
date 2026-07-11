import React, { useState } from 'react'
import HeaderSimple from '../components/_common/HeaderSimple'

import '../styles/payContractDetail/PayContractDetail.css'
import ContentContractDetail from '../components/payContractDetail/ContentContractDetail'
import FooterContractDetail from '../components/payContractDetail/FooterContractDetail'
import NavigatorContractDetail from '../components/payContractDetail/NavigatorContractDetail'
import ToastFail from '../components/_common/ToastFail'

export default function PayContractDetail() {
  const [toastTrigger, setToastTrigger] = useState(0)
  const [toastText, setToastText] = useState('검수가 완료되면 결제할 수 있어요')
  const [isUnderReview, setIsUnderReview] = useState(false)
  const [contractData, setContractData] = useState(null)

  const handleShowToast = () => {
    setToastText('검수가 완료되면 결제할 수 있어요')
    setToastTrigger(prev => prev + 1)
  }

  const handleEditBlocked = () => {
    setToastText('수정하기 전 결제를 취소해주세요\n송금 이후 정보 수정이 가능합니다')
    setToastTrigger(prev => prev + 1)
  }

  return (
    <div className='payContractDetail'>
      <ToastFail trigger={toastTrigger} text={toastText} />
      <HeaderSimple title='상세 내역' url='/'/>
      <ContentContractDetail onReviewStatusChange={setIsUnderReview} onContractDataChange={setContractData} />
      <FooterContractDetail />
      <NavigatorContractDetail isUnderReview={isUnderReview} onShowToast={handleShowToast} contractData={contractData} onEditBlocked={handleEditBlocked} />
    </div>
  )
}

