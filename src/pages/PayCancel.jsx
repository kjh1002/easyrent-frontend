import React from 'react'
import HeaderSimple from '../components/_common/HeaderSimple'
import { useParams } from 'react-router-dom'
import '../styles/payFail/PayFail.css'
import ContentPayCancel from '../components/payCancel/ContentPayCancel'
import FooterPayCancel from '../components/payCancel/FooterPayCancel'
import NavigatorPayCancel from '../components/payCancel/NavigatorPayCancel'

export default function PayCancel() {
  const { id } = useParams()

  return (
    <div className='payFail'>
      <HeaderSimple url={`/pay/proceed/${id}`} />
      <ContentPayCancel />
      <FooterPayCancel />
      <NavigatorPayCancel id={id} />
    </div>
  )
}
