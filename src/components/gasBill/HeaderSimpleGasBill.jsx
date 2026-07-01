import React, { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

import iconBack from '@img/signUp/iconBack.svg'
import iconRefresh from '@img/gasBill/iconRefresh.svg'

import '../../styles/_common/HeaderSimple.css'


export default function HeaderSimpleGasBill({ title, onAdd }) {
  const navigate = useNavigate()

  const handleBack = () => {
    navigate('/')
  }

  // 단일 페이지 분기: 라우트 이동 없이 입력 스텝으로 전환 (부모가 step 관리)
  const handleRefresh = () => {
    onAdd?.()
  }

  return (
    <header className='headerSimple'>
      <button className='headerSimple-back' onClick={handleBack}>
        <img className='back-image' src={iconBack} alt='뒤로가기' />
      </button>
      <div className='headerSimple-title'>
        <span className='title-text'>{title}</span>
      </div>
      <button className='headerSimple-edit' onClick={handleRefresh}>
        추가
      </button>
    </header>
  )
}
