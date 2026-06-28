import { useState } from 'react'
import flowPay from '@img/pay/flowPay.svg'
import brand from '@brand'

import '../../styles/pay/ModalFlow.css'

export default function ModalFlow({ onClose }) {
  const [isClosing, setIsClosing] = useState(false)
  
  const handleClose = () => {
    setIsClosing(true)
    setTimeout(() => {
      onClose?.()
    }, 300)
  }

  return (
    <>
      <div className={`pay-modalBg ${isClosing ? 'closing' : ''}`} onClick={handleClose}></div>
      <div className={`pay-modalFlow ${isClosing ? 'closing' : ''}`}>
        <div className='modalFlow-text'>
          <p className='text-title'>간편한 월세 프로세스</p>
          <p className='text-description'>
            <span className='highlight'>카드</span>로 결제하면<br /> {brand.shortName}가 안전하게 <span className='highlight'>임대인</span>에게 전달해요
          </p>
        </div>
        <div className='modalFlow-image'>
          <img className='image-flow' src={flowPay} alt="" />
        </div>
      </div>
    </>
  )
}
