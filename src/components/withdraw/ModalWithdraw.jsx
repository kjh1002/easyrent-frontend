import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { withdrawUser } from '../../js/apis/user/withdraw'
import '../../styles/withdraw/ModalWithdraw.css'

export default function ModalWithdraw({ isOpen, onClose, reason }) {
  const navigate = useNavigate()
  const [isClosing, setIsClosing] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setIsClosing(false)
    }
  }, [isOpen])

  const handleClose = () => {
    setIsClosing(true)
    setTimeout(() => {
      onClose?.()
    }, 300)
  }

  const clearCookies = () => {
    document.cookie.split(';').forEach((cookie) => {
      const name = cookie.split('=')[0].trim()
      document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`
    })
  }

  const handleWithdraw = async () => {
    try {
      const result = await withdrawUser(reason)
      if (result.success) {
        clearCookies()
        sessionStorage.clear()
        localStorage.clear()
        navigate('/login')
      }
    } catch (error) {
      console.error('탈퇴 실패:', error)
    }
  }

  if (!isOpen) return null

  return (
    <>
      <div className={`withdraw-modalBg ${isClosing ? 'closing' : ''}`} onClick={handleClose}></div>
      <div className={`withdraw-modalWithdraw ${isClosing ? 'closing' : ''}`}>
        <div className='modalWithdraw-text'>
          <p className='text-title'>정말 탈퇴하겠습니까?</p>
        </div>
        <div className='modalWithdraw-button'>
          <button className='button no' onClick={handleClose}>아니요</button>
          <button className='button yes' onClick={handleWithdraw}>탈퇴하겠습니다</button>
        </div>
      </div>
    </>
  )
}
