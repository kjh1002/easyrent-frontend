import React, { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

import iconBack from '@img/signUp/iconBack.svg'

import '../../styles/_common/HeaderSimple.css'


export default function HeaderSimplePayDetail({ title, contractId, category, status, transferFailed, cancelRequiredPaymentId, onEditBlocked }) {
  const navigate = useNavigate()

  const handleBack = () => {
    navigate(-1)
  }

  const handleEdit = () => {
    // 송금 실패한 결제를 취소하기 전에는 수정 불가 — 취소 버튼이 있는 결제 상세로 보낸다
    if (cancelRequiredPaymentId) {
      navigate(`/my/pay/history/${cancelRequiredPaymentId}`)
      return
    }
    // 결제 완료 후 송금 완료 전(SCHEDULED, TRANSFERRING)·송금 완료(PAID) 후에는 수정 불가
    if (status === 'PAID' || ((status === 'SCHEDULED' || status === 'TRANSFERRING') && !transferFailed)) {
      onEditBlocked?.()
      return
    }
    navigate(`/pay/contract/edit/${contractId}`, { state: { redirectPath: `/pay?tab=${category}` } })
  }

  return (
    <header className='headerSimple'>
      <button className='headerSimple-back' onClick={handleBack}>
        <img className='back-image' src={iconBack} alt='뒤로가기' />
      </button>
      <div className='headerSimple-title'>
        <span className='title-text'>{title}</span>
      </div>
      <button className='headerSimple-edit' onClick={handleEdit}>
        수정
      </button>
    </header>
  )
}
