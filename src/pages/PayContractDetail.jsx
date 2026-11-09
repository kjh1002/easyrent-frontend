import React, { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import HeaderSimple from '../components/_common/HeaderSimple'

import '../styles/payContractDetail/PayContractDetail.css'
import ContentContractDetail from '../components/payContractDetail/ContentContractDetail'
import FooterContractDetail from '../components/payContractDetail/FooterContractDetail'
import NavigatorContractDetail from '../components/payContractDetail/NavigatorContractDetail'
import ToastFail from '../components/_common/ToastFail'
import ToastSuccess from '../components/_common/ToastSuccess'

export default function PayContractDetail() {
  const location = useLocation()
  const [toastTrigger, setToastTrigger] = useState(0)
  const [successToastTrigger, setSuccessToastTrigger] = useState(0)
  const [toastText, setToastText] = useState('검수가 완료되면 결제할 수 있어요')
  const [isUnderReview, setIsUnderReview] = useState(false)
  const [contractData, setContractData] = useState(null)

  const handleShowToast = () => {
    setToastText('검수가 완료되면 결제할 수 있어요')
    setToastTrigger(prev => prev + 1)
  }

  const handleEditBlocked = () => {
    setToastText(contractData?.status === 'PAID'
      ? '송금 완료된 당일에는\n수정할 수 없어요'
      : '수정하기 전 결제를 취소해주세요\n송금 이후 정보 수정이 가능합니다')
    setToastTrigger(prev => prev + 1)
  }

  // 계약서 수정 완료 후 이동해 온 경우 토스트 표시
  useEffect(() => {
    if (location.state?.toast) {
      setSuccessToastTrigger(prev => prev + 1)
      // state 초기화 (뒤로가기 시 토스트 재표시 방지)
      window.history.replaceState({}, document.title)
    }
  }, [location.state])

  return (
    <div className='payContractDetail'>
      <ToastFail trigger={toastTrigger} text={toastText} />
      <ToastSuccess trigger={successToastTrigger} text={location.state?.toast} />
      <HeaderSimple title='상세 내역' url='/'/>
      <ContentContractDetail onReviewStatusChange={setIsUnderReview} onContractDataChange={setContractData} />
      <FooterContractDetail />
      <NavigatorContractDetail isUnderReview={isUnderReview} onShowToast={handleShowToast} contractData={contractData} onEditBlocked={handleEditBlocked} />
    </div>
  )
}

