import { useState, useEffect } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'

import { getPaymentProceed } from '../../js/apis/contracts/contracts'

import iconFail from '@img/pay/iconPending.svg'
import Skeleton from '../_common/Skeleton'

import '../../styles/payFail/ContentPayFail.css'
import { calcPaymentFee } from '../../js/funtions/paymentFee'
import { readDraft, draftAmountOf } from '../../js/funtions/paymentFee'

export default function ContentPayCancel({ draftAmount: draftAmountProp } = {}) {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const code = searchParams.get('code') || ''
  const message = searchParams.get('message') || ''

  // undefined = 불러오는 중, null = 조회 실패
  const [failInfo, setFailInfo] = useState(undefined)
  const loading = failInfo === undefined

  useEffect(() => {
    let cancelled = false
    const fetchPaymentFail = async () => {
      if (!id) {
        setFailInfo(null)
        return
      }
      try {
        const data = await getPaymentProceed(id)
        const recipient = data?.recipient ?? {}
        const { subtotal, feeTotal } = calcPaymentFee({ ...(data?.amount ?? {}), preSettlement: data?.preSettlement })
        // 실제 PG 요청 금액(쿠폰·포인트 반영)은 결제 준비 때 저장한 draft 에 있다. 없으면 계약 기준 예상액.
        const draftAmount = draftAmountProp ?? draftAmountOf(readDraft(id))
        const totalAmount = draftAmount ?? subtotal + feeTotal
        if (cancelled) return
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
        if (cancelled) return
        setFailInfo(null)
      }
    }
    fetchPaymentFail()
    return () => { cancelled = true }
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

      <div
        className={`content-info${loading ? ' payFail-skeleton' : ''}`}
        {...(loading ? { role: 'status', 'aria-busy': 'true', 'aria-label': '결제 시도 정보를 불러오는 중' } : {})}
      >
        <div className='info-title'>
          <p className='title-text'>결제 시도 정보</p>
        </div>
        <div className='info-infoList'>
          <div className='info-container'>
            <p className='info-name'>수취인</p>
            <p className='info-value'>{loading ? <Skeleton variant='text' className='skeleton-name' /> : (failInfo?.recipientName ?? '-')}</p>
          </div>
          <div className='info-container'>
            <p className='info-name'>입금 계좌</p>
            <p className='info-value'>{loading ? <Skeleton variant='text' className='skeleton-account' /> : `${failInfo?.bankName ?? ''} ${failInfo?.accountNumber ?? ''}`}</p>
          </div>
          <div className='info-container highlight'>
            <p className='info-name'>결제 금액</p>
            <p className='info-value'>{loading ? <Skeleton variant='text' className='skeleton-amount' /> : `${formatAmount(failInfo?.totalAmount)}원`}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
