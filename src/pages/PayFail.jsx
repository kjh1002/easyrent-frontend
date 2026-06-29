import { useEffect, useRef } from 'react'
import HeaderSimple from '../components/_common/HeaderSimple'
import { useParams, useSearchParams } from 'react-router-dom'
import ContentPayFail from '../components/payFail/ContentPayFail'
import '../styles/payFail/PayFail.css'
import FooterPayFail from '../components/payFail/FooterPayFail'
import NavigatorPayFail from '../components/payFail/NavigatorPayFail'
import { paymentFail } from '../js/apis/payment'

const DRAFT_STORAGE_KEY = 'easyrent.payment.draft'

export default function PayFail() {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const hasReportedRef = useRef(false)

  // PG 결제 실패 → BE handleFail 호출 (best effort, 1회)
  useEffect(() => {
    if (hasReportedRef.current) return
    hasReportedRef.current = true

    const draftRaw = sessionStorage.getItem(DRAFT_STORAGE_KEY)
    const draft = draftRaw ? safeParse(draftRaw) : null
    const orderId = searchParams.get('orderId') || draft?.orderId
    if (!orderId) return

    const code = searchParams.get('code') || ''
    const message = searchParams.get('message') || ''

    paymentFail({ code, message, orderId })
      .catch(err => console.warn('결제 실패 보고 실패:', err))
      .finally(() => sessionStorage.removeItem(DRAFT_STORAGE_KEY))
  }, [searchParams])

  return (
    <div className='payFail'>
      <HeaderSimple url={`/pay/proceed/${id}`} />
      <ContentPayFail />
      <FooterPayFail />
      <NavigatorPayFail id={id} />
    </div>
  )
}

function safeParse(raw) {
  try { return JSON.parse(raw) } catch { return null }
}
