import { useState } from 'react'

import iconClose from '@img/home/x-close.svg'
import { BANKS } from './banks'

import '../../../styles/payContract/3rd/ModalBank.css'

export default function ModalBank({ onClose, onSelect }) {
  const [isClosing, setIsClosing] = useState(false)

  const handleClose = () => {
    setIsClosing(true)
    setTimeout(() => {
      onClose?.()
    }, 300)
  }

  return (
    <>
      <div className={`setThird-modalBg ${isClosing ? 'closing' : ''}`} onClick={handleClose}></div>
      <div className={`setThird-modalBank ${isClosing ? 'closing' : ''}`}>
        <div className='modalBank-header'>
          <p className='header-title'>은행 선택</p>
          <img
            className='header-close'
            src={iconClose}
            alt="닫기"
            onClick={handleClose}
          />
        </div>
        <div className='modalBank-select'>
          <div className='select-grid'>
            {BANKS.filter((b) => b.type === 'bank').map((bank) => (
              <div key={bank.id} className='select-bank' onClick={() => { onSelect?.(bank.id); handleClose(); }}>
                <img className='bank-icon' src={bank.icon} alt="" />
                <p className='bank-text'>{bank.label}</p>
              </div>
            ))}
          </div>
          <p className='select-sectionTitle'>증권사</p>
          <div className='select-grid'>
            {BANKS.filter((b) => b.type === 'securities').map((bank) => (
              <div key={bank.id} className='select-bank' onClick={() => { onSelect?.(bank.id); handleClose(); }}>
                <img className='bank-icon' src={bank.icon} alt="" />
                <p className='bank-text'>{bank.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
