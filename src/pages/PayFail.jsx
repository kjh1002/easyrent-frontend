import { useEffect, useRef } from 'react'
import HeaderSimple from '../components/_common/HeaderSimple'
import { useParams, useSearchParams } from 'react-router-dom'
import ContentPayFail from '../components/payFail/ContentPayFail'
import '../styles/payFail/PayFail.css'
import FooterPayFail from '../components/payFail/FooterPayFail'
import NavigatorPayFail from '../components/payFail/NavigatorPayFail'
import { paymentFail } from '../js/apis/payment'
import { readDraft, clearDraft, draftAmountOf } from '../js/funtions/paymentFee'


export default function PayFail() {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const hasReportedRef = useRef(false)
  // 이 계약의 draft 만 사용 — 다른 계약의 PENDING 주문에 실패 처리를 보내지 않도록 (콜백에서 지우기 전에 읽어 둔다)
  const draftRef = useRef(readDraft(id, searchParams.get('orderId') || undefined))

  // PG 결제 실패 → BE handleFail 호출 (best effort, 1회)
  useEffect(() => {
    if (hasReportedRef.current) return
    hasReportedRef.current = true

    const draft = draftRef.current
    const orderId = searchParams.get('orderId') || draft?.orderId
    if (!orderId) return

    const code = searchParams.get('code') || ''
    const message = searchParams.get('message') || ''

    paymentFail({ code, message, orderId })
      .catch(err => console.warn('결제 실패 보고 실패:', err))
      .finally(() => clearDraft())
  }, [searchParams])

  return (
    <div className='payFail'>
      <HeaderSimple url={`/pay/proceed/${id}`} />
      <ContentPayFail draftAmount={draftAmountOf(draftRef.current)} />
      <FooterPayFail />
      <NavigatorPayFail id={id} />
    </div>
  )
}
