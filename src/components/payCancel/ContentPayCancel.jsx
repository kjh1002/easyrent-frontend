import { useState, useEffect } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'

import { getPaymentProceed } from '../../js/apis/contracts/contracts'

import iconFail from '@img/pay/iconPending.svg'

import '../../styles/payFail/ContentPayFail.css'

export default function ContentPayCancel() {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const code = searchParams.get('code') || ''
  const message = searchParams.get('message') || ''

  const [failInfo, setFailInfo] = useState(null)

  useEffect(() => {
    const fetchPaymentFail = async () => {
      if (!id) return
      try {
        const data = await getPaymentProceed(id)
        const recipient = data?.recipient ?? {}
        const amount = data?.amount ?? {}
        const subtotal = (amount.rent ?? 0) + (amount.managementFee ?? 0)
        const fee = Math.floor(subtotal * (amount.feeRate ?? 0) / 100)
        const totalAmount = subtotal + fee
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
  }, [id])

  const formatAmount = (amount) => {
    return amount?.toLocaleString() ?? '0'
  }

  return (
    <div className='payFail-content'>
      <div className='content-title'>
        <img className='title-icon' src={iconFail} alt="" />
        <p className='title-name'>결제가 취소되었습니다</p>
        <p className='title-desciption'>이전 페이지에서 결제를 다시 진행해주세요</p>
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
