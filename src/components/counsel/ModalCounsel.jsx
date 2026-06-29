import { useState, useEffect } from 'react'
import '../../styles/counsel/ModalCounsel.css'

const TYPE_TEXT = {
  email: '이메일을',
  kakao: '카카오톡을',
}

const TYPE_LINK = {
  // TODO(easyrent): 상담 이메일 실제 값으로 교체 (현재 zette 임시값)
  email: 'mailto:support@example.com',
  kakao: 'http://pf.kakao.com/_ixixeAX/chat' // 카카오톡 채팅 연결 필요
}

export default function ModalCounsel({ isOpen, onClose, type }) {
  const [isClosing, setIsClosing] = useState(false)
  const [shouldRender, setShouldRender] = useState(false)
  const text = TYPE_TEXT[type] || '서비스를'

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
      className={`modal-counsel-overlay ${isClosing ? 'closing' : ''}`}
      onClick={handleOverlayClick}
    >
      <div className={`modal-counsel ${isClosing ? 'closing' : ''}`}>
        <p className='modal-title'>서비스를 이용하기 위해 {text} 열까요?</p>
        <div className='modal-button'>
          <button className='modal-closeButton' onClick={handleClose}>아니요</button>
          <button className={`modal-openButton ${type}`}>
            <a className={`openButton-text ${type}`} href={TYPE_LINK[type]} >열기</a>
          </button>
        </div>
      </div>
    </div>
  )
}
