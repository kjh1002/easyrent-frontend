import { useState, useEffect, useRef } from 'react'
import imgXClose from '@img/home/x-close.svg'
import { getNotifications } from '../../js/apis/ad/notification'
import '../../styles/home/Notification.css'
import { resolveAdIcon } from '../../js/funtions/adIcon'

export default function Notification() {
  const [isVisible, setIsVisible] = useState(true)
  const [isClosing, setIsClosing] = useState(false)
  const [notifications, setNotifications] = useState([])

  // API 호출
  useEffect(() => {
    const fetchNotifications = async () => {
      const data = await getNotifications()
      setNotifications(data)
    }
    fetchNotifications()
  }, [])

  const handleClose = () => {
    setIsClosing(true)
    setTimeout(() => {
      setIsVisible(false)
    }, 300)
  }

  if (!isVisible || notifications.length === 0) {
    return null
  }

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
