import { useSearchParams } from 'react-router-dom'

import iconCheckBlue from '@img/pay/iconCheckBlue.svg'

import '../../styles/paySuccess/ContentPaySuccess.css'

export default function ContentPaySuccess({ paymentSuccess }) {
  const [searchParams] = useSearchParams()
  const transactionId = searchParams.get('transactionId') || ''
  const amountFromUrl = searchParams.get('amount') || ''
  const amount = amountFromUrl !== '' ? Number(amountFromUrl) : (paymentSuccess?.totalAmount ?? 0)

  const formattedAmount = Number(amount).toLocaleString()

  // API 데이터 추출
  const paymentType = paymentSuccess?.paymentType === 'auto' ? '자동 결제' : '일회성 결제'
  const paymentCompletedDate = paymentSuccess?.paymentCompletedDate || '-'
  const rentDueDate = paymentSuccess?.rentDueDate || '-'
  const recipientName = paymentSuccess?.recipientName || '-'
  const bankInfo = paymentSuccess?.bankName && paymentSuccess?.accountNumber
    ? `${paymentSuccess.bankName} ${paymentSuccess.accountNumber}`
    : '-'

  return (
    <div className='paySuccess-content'>
      <div className='content-title'>
        <img className='title-icon' src={iconCheckBlue} alt="" />
        <p className='title-name'>결제가 완료되었습니다</p>
        <p className='title-desciption'>월세 결제가 성공적으로 완료되었습니다</p>
        <p className='title-value'>{formattedAmount}원</p>
      </div>

      <div className='content-info'>
        <div className='info-title'>
          <p className='title-text'>결제 정보</p>
        </div>
        <div className='info-infoList'>
          <div className='info-container'>
            <p className='info-name'>결제 유형</p>
            <p className='info-value'>{paymentType}</p>
          </div>
          <div className='info-container'>
            <p className='info-name'>결제 완료일</p>
            <p className='info-value'>{paymentCompletedDate}</p>
          </div>
          <div className='info-container'>
            <p className='info-name'>월세 납부일</p>
            <p className='info-value'>{rentDueDate}</p>
          </div>
          <div className='info-container'>
            <p className='info-name'>수취인</p>
            <p className='info-value'>{recipientName}</p>
          </div>
          <div className='info-container'>
            <p className='info-name'>입금 계좌</p>
            <p className='info-value'>{bankInfo}</p>
          </div>
        </div>
      </div>

      <div className='content-footer'>
        <p className='footer-code'>{transactionId}</p>
        <p className='footer-info'>결제 내역은 결제 내역 페이지에서 언제든지 확인하실 수 있어요</p>
      </div>
    </div>
  )
}
