import { useState, useEffect } from 'react'
import { useParams, useSearchParams, useNavigate } from 'react-router-dom'

import { getPaymentProceed } from '../../js/apis/contracts/contracts'

import iconFail from '@img/pay/iconFail.svg'

import '../../styles/payFail/ContentPayFail.css'
import { calcPaymentFee } from '../../js/funtions/paymentFee'


export default function ContentPayFail({ draftAmount: draftAmountProp } = {}) {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const code = searchParams.get('code') || ''
  const message = searchParams.get('message') || ''

  const navigate = useNavigate()
  const [failInfo, setFailInfo] = useState(null)

  useEffect(() => {
    if (code === '9999') {
      navigate(`/pay/proceed/${id}`, { replace: true })
      //navigate(`/pay/proceed/${id}/cancel?${searchParams.toString()}`, { replace: true })
      return
    }
    const fetchPaymentFail = async () => {
      if (!id) return
      try {
        const data = await getPaymentProceed(id)
        const recipient = data?.recipient ?? {}
        const { subtotal, feeTotal } = calcPaymentFee({ ...(data?.amount ?? {}), preSettlement: data?.preSettlement })
        // 실제 PG 요청 금액(쿠폰·포인트 반영)은 결제 준비 때 저장한 draft 에 있다. 없으면 계약 기준 예상액.
        // 부모(PayFail)가 계약·주문을 확인해 넘긴 금액만 사용 — 여기서 다시 읽으면 다른 주문 금액이 섞일 수 있다
        const draftAmount = draftAmountProp ?? null
        const totalAmount = draftAmount ?? subtotal + feeTotal
        setFailInfo({
          recipientName: recipient.name ?? '',
          bankName: recipient.bankName ?? '',
          accountNumber: recipient.accountNumber ?? '',
          totalAmount,
        })
      } catch (err) {
        if (import.meta.env.DEV) {
          console.debug('결제 시도 정보 조회 실패:', err)
        }
        setFailInfo(null)
      }
    }
    fetchPaymentFail()
  }, [id, code])

  const formatAmount = (amount) => {
    return amount?.toLocaleString() ?? '0'
  }

  if(code === '9999'){
    return
  }

  return (
    <div className='payFail-content'>
      <div className='content-title'>
        <img className='title-icon' src={iconFail} alt="" />
        <p className='title-name'>결제에 실패했습니다</p>
        <p className='title-desciption'>결제 과정에서 문제가 발생했습니다</p>
      </div>

      <div className='content-info'>
        <div className='info-title'>
          <p className='title-text'>실패 사유</p>
        </div>
        <div className='info-infoList'>
          <div className='info-container'>
            <p className='info-name'>오류 코드</p>
            <p className='info-value'>{code}</p>
          </div>
          <div className='info-container'>
            <p className='info-name'>오류 메세지</p>
            <p className='info-value'>{message}</p>
          </div>
        </div>
      </div>
      <div className='content-info'>
        <div className='info-title'>
          <p className='title-text'>결제 시도 정보</p>
        </div>
        <div className='info-infoList'>
          <div className='info-container'>
            <p className='info-name'>수취인</p>
            <p className='info-value'>{failInfo?.recipientName ?? '-'}</p>
          </div>
          <div className='info-container'>
            <p className='info-name'>입금 계좌</p>
            <p className='info-value'>{failInfo?.bankName} {failInfo?.accountNumber}</p>
          </div>
          <div className='info-container highlight'>
            <p className='info-name'>결제 금액</p>
            <p className='info-value'>{formatAmount(failInfo?.totalAmount)}원</p>
          </div>
        </div>
      </div>
    </div>
  )
}
