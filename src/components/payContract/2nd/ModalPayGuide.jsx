import { useState } from 'react'
import { createPortal } from 'react-dom'

import usePreSettlementEnabled from '../../../js/hooks/usePreSettlementEnabled'
import '../../../styles/payContract/2nd/ModalPayGuide.css'

export default function ModalPayGuide({ onClose }) {
  const preSettlementEnabled = usePreSettlementEnabled()
  const [isClosing, setIsClosing] = useState(false)

  const handleClose = () => {
    setIsClosing(true)
    setTimeout(() => {
      onClose?.()
    }, 300)
  }

  return createPortal(
    <>
      <div className={`setSecond-modalBg ${isClosing ? 'closing' : ''}`}></div>
      <div className={`setSecond-modalPayGuide ${isClosing ? 'closing' : ''}`}>
        <div className='modalPayGuide-header'>
          <p className='header-title'>결제·취소 안내</p>
        </div>
        <div className='modalPayGuide-content'>
          <p className='modalPayGuide-subtitle'>{preSettlementEnabled ? '시간 제한 없이 언제든 결제하실 수 있어요' : '납부일 전 영업일까지 결제해 주세요'}</p>

          <div className='modalPayGuide-info send'>
            <p className='info-title'>납부일 당일 송금</p>
            <p className='info-subtitle'>선택하신 납부일(월세일)에 임대인 계좌로 송금돼요.</p>
            <p className='info-description'>결제를 미리 해두셔도 송금은 납부일에 진행돼요.</p>
            <p className='info-highlight'>{preSettlementEnabled ? '납부일이 결제 당일·주말·공휴일·연휴여도 그날 바로 송금돼요' : '납부일 당일, 그리고 납부일까지 은행 영업일이 없는 날에는 결제할 수 없어요'}</p>
          </div>

          <div className='modalPayGuide-info cancel'>
            <p className='info-title'>취소 마감</p>
            <p className='info-subtitle'>결제 취소는 납부일 <span className='highlight'>전날 23:00</span>까지만 가능해요.</p>
            <p className='info-description'>예) 5월 10일 납부 → 5월 9일 23:00 취소 마감</p>
            <p className='info-highlight'>납부일 당일 결제·송금 건은 취소할 수 없어요.</p>
          </div>

          <button className='modalPayGuide-button' onClick={handleClose}>확인했어요</button>
        </div>
      </div>
    </>,
    document.body
  )
}
