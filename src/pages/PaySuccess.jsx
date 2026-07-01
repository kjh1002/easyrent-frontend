import { useEffect, useRef, useState } from 'react'
import { useParams, useNavigate, useSearchParams } from 'react-router-dom'

import HeaderSimple from '../components/_common/HeaderSimple'
import ContentPaySuccess from '../components/paySuccess/ContentPaySuccess'
import NavigatorPaySuccess from '../components/paySuccess/NavigatorPaySuccess'

import { getPaymentSuccess } from '../js/apis/contracts/contracts'
import { getLatestPaymentIdByContractId } from '../js/apis/contracts/pay'
import { paymentSuccess as confirmPayment } from '../js/apis/payment'
import { refreshMinFeeRate } from '../js/funtions/minFeeRate'

import '../styles/paySuccess/PaySuccess.css'

const DRAFT_STORAGE_KEY = 'easyrent.payment.draft'

export default function PaySuccess() {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [paymentSuccess, setPaymentSuccess] = useState(null)
  const [paymentId, setPaymentId] = useState(null)
  const [loadError, setLoadError] = useState(false)
  const hasConfirmedRef = useRef(false)

  // 1) PG 결제창 완료 → BE handleSuccess 호출 후, 그 결과로 생성된 최신 paymentId 조회.
  //    confirm 이 끝나야 Payment.status 가 SUCCESS 로 바뀌므로 순차 실행 필수 (race 방지).
  useEffect(() => {
    if (hasConfirmedRef.current) return
    hasConfirmedRef.current = true

    const draftRaw = sessionStorage.getItem(DRAFT_STORAGE_KEY)
    const draft = draftRaw ? safeParse(draftRaw) : null
    const orderId = searchParams.get('orderId') || draft?.orderId

    const run = async () => {
      if (orderId) {
        const transactionId = searchParams.get('transactionId') || ''
        const method = searchParams.get('method') || 'CARD'
        const amountParam = searchParams.get('amount')
        const amount = amountParam != null ? Number(amountParam) : (draft?.finalAmount ?? null)
        const code = searchParams.get('code') || 'SUCCESS'
        const message = searchParams.get('message') || ''

        try {
          await confirmPayment({ code, message, transactionId, orderId, method, amount })
          sessionStorage.removeItem(DRAFT_STORAGE_KEY)
        } catch (err) {
          console.error('결제 승인 동기화 실패:', err)
          setLoadError(true)
          return
        }
      }

      if (!id) return
      try {
        const latestId = await getLatestPaymentIdByContractId(id)
        if (!latestId) {
          setLoadError(true)
          return
        }
        setPaymentId(latestId)
      } catch (_) {
        setLoadError(true)
      }
    }
    run()
  }, [searchParams, id])

  // 2) 결제 성공 상세 정보 조회
  useEffect(() => {
    const fetchPaymentSuccess = async () => {
      if (!id) return
      try {
        const data = await getPaymentSuccess(id)
        setPaymentSuccess(data)
        refreshMinFeeRate().catch(() => {})
      } catch (err) {
        console.error('결제 성공 정보 조회 실패:', err)
        setLoadError(true)
      }
    }
    fetchPaymentSuccess()
  }, [id])

  if (loadError) {
    return (
      <div className='paySuccess'>
        <HeaderSimple url='/pay' />
        <div style={{ padding: '40px 20px', textAlign: 'center' }}>
          <p style={{ fontSize: '16px', color: '#666' }}>결제 정보를 찾을 수 없습니다.</p>
          <button onClick={() => navigate('/', { replace: true })} style={{ marginTop: '20px', padding: '12px 24px', background: 'var(--color-primary)', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '14px', cursor: 'pointer' }}>
            홈으로 돌아가기
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className='paySuccess'>
      <HeaderSimple url='/pay'/>
      <ContentPaySuccess paymentSuccess={paymentSuccess} />
      <NavigatorPaySuccess id={id} paymentId={paymentId} />
    </div>
  )
}

function safeParse(raw) {
  try { return JSON.parse(raw) } catch { return null }
}
