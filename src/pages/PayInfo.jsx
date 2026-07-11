import React, { useState } from 'react'
import HeaderSimple from '../components/_common/HeaderSimple'
import { useSearchParams, useNavigate } from 'react-router-dom'

import '../styles/payInfo/PayInfo.css'
import ContentPayInfo from '../components/payInfo/ContentPayInfo'
import FooterPayInfo from '../components/payInfo/FooterPayInfo'
import ToastFail from '../components/_common/ToastFail'

const categoryConfig = {
  house: { title: '집' },
  store: { title: '가게' },
  etc: { title: '기타' }
}

export default function PayInfo() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const category = searchParams.get('category') || 'house'
  const config = categoryConfig[category] || categoryConfig.house
  const [toastTrigger, setToastTrigger] = useState(0)
  const [toastText, setToastText] = useState('결제할 수 없는 월세입니다')

  const handleShowToast = (text) => {
    setToastText(text || '결제할 수 없는 월세입니다')
    setToastTrigger(prev => prev + 1)
  }

  return (
    <div className='payInfo'>
      <ToastFail trigger={toastTrigger} text={toastText} />
      <HeaderSimple title={config.title} onBack={() => navigate('/pay', { state: { tab: category } })} />
      <ContentPayInfo category={category} onShowToast={handleShowToast} />
      <FooterPayInfo />
    </div>
  )
}
