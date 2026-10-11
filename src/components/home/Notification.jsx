import { useState, useEffect, useRef } from 'react'
import imgXClose from '@img/home/x-close.svg'
import { getNotifications } from '../../js/apis/ad/notification'
import NotificationSkeleton from './NotificationSkeleton'
import '../../styles/home/Notification.css'
import { resolveAdIcon } from '../../js/funtions/adIcon'

export default function Notification() {
  const [isVisible, setIsVisible] = useState(true)
  const [isClosing, setIsClosing] = useState(false)
  // null: 로딩 중 / []: 공지 없음
  const [notifications, setNotifications] = useState(null)

  // API 호출
  useEffect(() => {
    let cancelled = false
    const fetchNotifications = async () => {
      try {
        const data = await getNotifications()
        if (!cancelled) setNotifications(Array.isArray(data) ? data : [])
      } catch (error) {
        if (import.meta.env.DEV) console.debug('[Notification] 공지 조회 실패:', error)
        if (!cancelled) setNotifications([])
      }
    }
    fetchNotifications()
    return () => { cancelled = true }
  }, [])

  const handleClose = () => {
    setIsClosing(true)
    setTimeout(() => {
      setIsVisible(false)
    }, 300)
  }

  if (!isVisible) return null
  if (notifications === null) return <NotificationSkeleton />
  if (notifications.length === 0) return null

  // 첫 번째 알림만 표시
  const notification = notifications[0]

  return (
    <div className={`home-notification${isClosing ? ' closing' : ''}`}>
      <div className='notification-content'>
        <div className='notification-icon'>
          <img src={resolveAdIcon(notification.iconUrl)} alt='' className='icon-image' />
        </div>
        <div className='notification-text'>
          <span className='text-label'>{notification.label}</span>
          <p className='text-title'>{notification.title}</p>
          <span className='text-description'>{notification.description}</span>
        </div>
      </div>
      <button className='notification-close' onClick={handleClose}>
        <img src={imgXClose} alt='닫기' className='close-icon' />
      </button>
    </div>
  )
}
