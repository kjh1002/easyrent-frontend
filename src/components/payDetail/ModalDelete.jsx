import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { deleteContract } from '../../js/apis/contracts/contracts'

import iconXCircle from '@img/toast/errorIcon.svg'

import '../../styles/payDetail/ModalDelete.css'

export default function ModalDelete({ onClose, onDeleteFail, contractId }) {
  const navigate = useNavigate()
  const [isClosing, setIsClosing] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const handleClose = () => {
    setIsClosing(true)
    setTimeout(() => {
      onClose?.()
    }, 200)
  }

  const handleConfirm = async () => {
    if (isDeleting) return

    setIsDeleting(true)
    try {
      await deleteContract(contractId)
    } catch (err) {
      const message = err?.response?.data?.message || '현재 상태에서는 삭제할 수 없어요'
      onDeleteFail?.(message)
      setIsClosing(true)
      setTimeout(() => {
        onClose?.()
      }, 200)
      return
    }

    setIsClosing(true)
    setTimeout(() => {
      navigate('/pay')
    }, 200)
  }

  return (
    <>
      <div className={`modalDelete-overlay ${isClosing ? 'closing' : ''}`} onClick={handleClose}></div>
      <div className={`payDetail-modalDelete ${isClosing ? 'closing' : ''}`}>
        <div className='modalDelete-header'>
          <img className='header-icon' src={iconXCircle} alt="" />
          <p className='header-title'>등록 내역을 삭제하시겠습니까?</p>
          <p className='header-description'>삭제 시 복구할 수 없습니다</p>
        </div>
        <div className='modalDelete-button'>
          <button className='button cancel' onClick={handleClose}>취소</button>
          <button className='button confirm' onClick={handleConfirm} disabled={isDeleting}>확인</button>
        </div>
      </div>
    </>
  )
}
