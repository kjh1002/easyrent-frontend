import { useState, useEffect } from 'react'
import '../../styles/home/ModalNewConstract.css'

import imgHouseAddIcon from '@img/home/house-add-icon.svg'
import { useNavigate } from 'react-router-dom'

export default function ModalNewConstract({ isOpen, onClose, onConfirm }) {
  const navigate = useNavigate();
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

  const handleConfirm = () => {
    navigate('/pay/contract')
  }

  if (!shouldRender) return null

  return (
    <div
      className={`modal-newConstract-overlay ${isClosing ? 'closing' : ''}`}
      onClick={handleOverlayClick}
    >
      <div className={`modal-newConstract ${isClosing ? 'closing' : ''}`}>
        <div className='modal-content'>
          <div className='modal-info'>
            <img src={imgHouseAddIcon} alt='' className='modal-icon' />
            <div className='modal-textGroup'>
              <p className='modal-title'>처음이시네요</p>
              <p className='modal-description'>
                <span className='highlight'>월세 정보 등록</span> 페이지로 이동할게요
              </p>
            </div>
          </div>
          <button className='modal-button' onClick={handleConfirm}>
            <span className='button-text'>월세 정보 등록하기</span>
          </button>
        </div>
      </div>
    </div>
  )
}
