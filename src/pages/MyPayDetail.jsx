import React, { useState } from 'react'
import { useParams, useNavigate, useLocation } from 'react-router'
import HeaderSimple from '../components/_common/HeaderSimple'
import FooterPayDetail from '../components/myPayDetail/FooterPayDetail'

import '../styles/myPayDetail/PayDetail.css'
import ContentPayDetail from '../components/myPayDetail/ContentPayDetail'
import ModalCancel from '../components/myPayDetail/ModalCancel'

export default function MyPayDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false)

  return (
    <div className='payDetail'>
      <HeaderSimple title='상세 내역' onBack={() => navigate('/my/pay/history', { state: { from: location.state?.from } })}/>
      <ContentPayDetail onCancelClick={() => setIsCancelModalOpen(true)} />
      <FooterPayDetail />
      {isCancelModalOpen && (
        <ModalCancel paymentId={id} onClose={() => setIsCancelModalOpen(false)} />
      )}
    </div>
  )
}
