import { useState, useEffect } from 'react'
import '../../styles/benefit/ModalPointInfo.css'

import infoIcon from '@img/benefit/infoIconGray.svg'
import closeIcon from '@img/benefit/closeIcon.svg'

export default function ModalPointInfo({ isOpen, onClose }) {
  const [isClosing, setIsClosing] = useState(false)
  const [shouldRender, setShouldRender] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true)
      setIsClosing(false)
    }
  }, [isOpen])

  const handleClose = () => {
    setIsClosing(true)
    setTimeout(() => {
      setShouldRender(false)
      onClose?.()
    }, 200)
  }

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      handleClose()
    }
  }

  if (!shouldRender) return null

  return (
    <div
      className={`modal-pointInfo-overlay ${isClosing ? 'closing' : ''}`}
      onClick={handleOverlayClick}
    >
      <div className={`modal-pointInfo ${isClosing ? 'closing' : ''}`}>
        <div className='modal-content'>
          <div className='content-header'>
            <img src={infoIcon} alt='' className='header-icon' />
            <span className='header-title'>포인트 사용 안내</span>
          </div>
          <div className='content-body'>
            <p className='body-text'>월세 결제 시 수수료 결제에 사용 가능</p>
            <p className='body-text'>1P = 1원, 최소 1000P부터 사용</p>
            <p className='body-text'>유효기간: 적립일로부터 2년</p>
          </div>
        </div>
        <button className='modal-closeButton' onClick={handleClose}>
          <img src={closeIcon} alt='닫기' className='closeButton-icon' />
        </button>
      </div>
    </div>
  )
}
