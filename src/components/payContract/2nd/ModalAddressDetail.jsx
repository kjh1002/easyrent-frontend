import { useState } from 'react'

import iconClose from '@img/home/x-close.svg'

import { useKeyboardInset } from '../../../js/hooks/useKeyboardInset'
import { useKoreanInput } from '../../../js/hooks/useKoreanInput'
import '../../../styles/payContract/2nd/ModalAddressDetail.css'

export default function ModalAddressDetail({
  onClose,
  onBack,
  onConfirm,
  selectedAddress,
}) {
  const [isClosing, setIsClosing] = useState(false)
  const keyboardInset = useKeyboardInset()
  const detailAddressInput = useKoreanInput('')
  const detailAddress = detailAddressInput.value

  const handleClose = () => {
    setIsClosing(true)
    setTimeout(() => {
      onClose?.()
    }, 300)
  }

  const handleBack = () => {
    setIsClosing(true)
    setTimeout(() => {
      onBack?.()
    }, 300)
  }

  const handleConfirm = () => {
    setIsClosing(true)
    setTimeout(() => {
      onConfirm?.({ address: selectedAddress, detail: detailAddress })
    }, 300)
  }

  const fullAddress = selectedAddress
    ? detailAddress
      ? `${selectedAddress.title}, ${detailAddress}`
      : selectedAddress.title
    : ''

  return (
    <>
      <div className={`modalAddress-modalBg ${isClosing ? 'closing' : ''}`} onClick={handleClose}></div>
      <div
        className={`modalAddress-modalAddressDetail ${isClosing ? 'closing' : ''}`}
        style={
          keyboardInset > 0 && !isClosing
            ? { transform: `translateY(-${keyboardInset}px)`, animation: 'none' }
            : undefined
        }
      >
        <div className='modalAddressDetail-header'>
          <p className='header-title'>상세주소 입력</p>
          <img
            className='header-close'
            src={iconClose}
            alt="닫기"
            onClick={handleClose}
          />
        </div>
        <div className='modalAddressDetail-content'>
          <div className='content-address'>
            <p className='address-title'>선택된 주소</p>
            <p className='address-text'>{selectedAddress?.title || ''}</p>
          </div>
          <div className='content-input'>
            <p className='input-title'>상세주소</p>
            <div className={`input-container ${detailAddress ? 'has-value' : ''}`}>
              <input
                type="text"
                className='input-field'
                placeholder='동, 호수를 입력해주세요 (예: 101동 203호)'
                value={detailAddress}
                onChange={detailAddressInput.onChange}
                onCompositionStart={detailAddressInput.onCompositionStart}
                onCompositionEnd={detailAddressInput.onCompositionEnd}
                onBlur={detailAddressInput.onBlur}
                lang='ko'
                autoComplete='off'
              />
            </div>
            <p className='input-info'>상세주소가 없으면 비워둔 채 확인을 눌러주세요</p>
          </div>
          <div className='content-result'>
            <p className='result-title'>전체주소</p>
            <div className='result-container'>
              <p className='result-text'>{fullAddress}</p>
            </div>
          </div>
        </div>
        <div className='modalAddressDetail-button'>
          <button className='button-cancel' onClick={handleBack}>이전</button>
          <button className='button-confirm' onClick={handleConfirm}>확인</button>
        </div>
      </div>
    </>
  )
}
