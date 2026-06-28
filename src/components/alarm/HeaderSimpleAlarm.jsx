import React, { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

import iconBack from '@img/signUp/iconBack.svg'

import '../../styles/_common/HeaderSimple.css'


export default function HeaderSimpleAlarm({notifications, onReadAll}) {
  const navigate = useNavigate()
  const unreadCount = notifications.filter(n => n.unread).length
  const [isUpdating, setIsUpdating] = useState(false)
  const prevCountRef = useRef(unreadCount)

  useEffect(() => {
    if (prevCountRef.current !== unreadCount && unreadCount > 0) {
      setIsUpdating(true)
      const timer = setTimeout(() => setIsUpdating(false), 200)
      return () => clearTimeout(timer)
    }
    prevCountRef.current = unreadCount
  }, [unreadCount])

  const handleBack = () => {
    navigate(-1)
  }

  return (
    <header className='headerSimple'>
      <button className='headerSimple-back' onClick={handleBack}>
        <img className='back-image' src={iconBack} alt='뒤로가기' />
      </button>
      <div className='headerSimple-title'>
        <span className='title-text'>알림</span>
        <div className={`title-badge ${unreadCount === 0 ? 'hide' : ''} ${isUpdating ? 'updating' : ''}`}>
          <span className='badge-text'>{unreadCount}</span>
        </div>
      </div>
      <button className='headerSimple-readAll' onClick={onReadAll}>
        모두 읽음
      </button>
    </header>
  )
}
