import { useState } from 'react'
import { cancelPayment } from '../../js/apis/contracts/pay'

import '../../styles/myPayDetail/ModalCancel.css'

export default function ModalCancel({ paymentId, onClose }) {
  const [isClosing, setIsClosing] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleClose = () => {
    setIsClosing(true)
    setTimeout(() => {
      onClose?.()
    }, 300)
  }

  const handleConfirm = async () => {
    if (isSubmitting || !paymentId) return
    setIsSubmitting(true)
    try {
      await cancelPayment(paymentId)
      window.location.reload()
    } catch (error) {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <div className={`payDetail-modalBg ${isClosing ? 'closing' : ''}`} onClick={handleClose}></div>
      <div className={`payDetail-modalCancel ${isClosing ? 'closing' : ''}`}>
        <div className='modalCancel-text'>
          <p className='text-title'>결제를 취소하시겠어요?</p>
          <p className='text-info'>취소 후에는 되돌릴 수 없으며,<br />카드사 취소 반영은 영업일 기준 3~5일이 소요될 수 있습니다.</p>
        </div>
        <div className='modalCancel-button'>
          <button className='button-back' onClick={handleClose} disabled={isSubmitting}>돌아가기</button>
          <button
            className={`button-confirm ${isSubmitting ? 'loading' : ''}`}
            onClick={handleConfirm}
            disabled={isSubmitting}
          >
            {isSubmitting ? <span className='button-spinner' /> : '취소하기'}
          </button>
        </div>
      </div>
    </>
  )
}
