import React, { useState } from 'react'
import { useParams } from 'react-router'
import HeaderSimple from '../components/_common/HeaderSimple'
import FooterPayDetail from '../components/myPayDetail/FooterPayDetail'

import '../styles/myPayDetail/PayDetail.css'
import ContentPayDetail from '../components/myPayDetail/ContentPayDetail'
import ModalCancel from '../components/myPayDetail/ModalCancel'

export default function MyPayDetail() {
  const { id } = useParams()
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false)

  return (
    <div className='payDetail'>
      <HeaderSimple title='상세 내역' url='/my/pay/history'/>
      <ContentPayDetail onCancelClick={() => setIsCancelModalOpen(true)} />
      <FooterPayDetail />
      {isCancelModalOpen && (
        <ModalCancel paymentId={id} onClose={() => setIsCancelModalOpen(false)} />
      )}
    </div>
  )
}
