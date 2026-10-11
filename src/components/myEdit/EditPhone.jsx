import React, { useState, useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import { updateUserPhone } from '../../js/apis/user/info'
import { sendVerificationCode, resendVerificationCode, verifyCode } from '../../js/apis/user/phone'

import iconCheckCircle from '@img/signUp/icon-check-circle.svg'
import iconXCircle from '@img/signUp/icon-x-circle.svg'

import '../../styles/myEdit/MyEditContainer.css'

const RESEND_COOLDOWN = 60
const VALID_TIME = 300

const formatPhoneNumber = (value) => {
  const numbers = value.replace(/[^\d]/g, '')
  if (numbers.length <= 3) return numbers
  if (numbers.length <= 7) return `${numbers.slice(0, 3)}-${numbers.slice(3)}`
  return `${numbers.slice(0, 3)}-${numbers.slice(3, 7)}-${numbers.slice(7, 11)}`
}

export default function EditPhone({ onToast }) {
  const location = useLocation()
  const navigate = useNavigate()
  const defaultValue = location.state?.defaultValue || ''

  const [phoneNumber, setPhoneNumber] = useState(formatPhoneNumber(defaultValue))
  const [certNum, setCertNum] = useState('')
  const [isCodeSent, setIsCodeSent] = useState(false)
  const [verifyStatus, setVerifyStatus] = useState(null)
  const [verifyToken, setVerifyToken] = useState(null)
  const [timeLeft, setTimeLeft] = useState(0)
  const timerRef = useRef(null)

  const isValidPhone = phoneNumber.replace(/[^\d]/g, '').length === 11 && phoneNumber !== defaultValue

  // 이벤트 처리
  const handleChangePhone = (e) => {
    const formatted = formatPhoneNumber(e.target.value)
    setPhoneNumber(formatted)
  }

  const handleChangeCert = async (e) => {
    const value = e.target.value.replace(/[^\d]/g, '').slice(0, 6)
    setCertNum(value)

    // 6자리 입력 완료 시 자동 인증
    if (value.length === 6 && timeLeft > 0) {
      try {
        const result = await verifyCode(phoneNumber, value)
        if (result?.verified) {
          if (timerRef.current) clearInterval(timerRef.current)
          setVerifyToken(result.verifyToken)
          setVerifyStatus('success')
        } else {
          if (timerRef.current) clearInterval(timerRef.current)
          setTimeLeft(0)
          setVerifyStatus('error')
        }
      } catch {
        if (timerRef.current) clearInterval(timerRef.current)
        setTimeLeft(0)
        setVerifyStatus('error')
      }
    }
  }

  const startTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current)
    setTimeLeft(VALID_TIME)
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current)
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  // api 호출
  const handleSendCode = async () => {
    if (!isCodeSent && isValidPhone) {
      await sendVerificationCode(phoneNumber)
      setIsCodeSent(true)
      startTimer()
    }
  }

  const handleResend = async () => {
    if (verifyStatus === 'success') return
    if (timeLeft > VALID_TIME - RESEND_COOLDOWN) {
      onToast?.()
      return
    }
    await resendVerificationCode(phoneNumber)
    setCertNum('')
    setVerifyStatus(null)
    startTimer()
  }

  // 타이머 초기화
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [])

  const formatTime = (seconds) => {
    const min = String(Math.floor(seconds / 60)).padStart(2, '0')
    const sec = String(seconds % 60).padStart(2, '0')
    return `${min}:${sec}`
  }

  const handleSubmit = async () => {
    try {
      await updateUserPhone(phoneNumber, verifyToken)
      navigate('/my/detail', { state: { type: '휴대폰 번호', status: 'success' } })
    } catch (e) {
      // 다른 회원이 쓰는 번호(PHONE_ALREADY_EXISTS), 인증 만료 등 — 서버 메시지 안내
      alert(e?.response?.data?.message || '휴대폰 번호를 변경하지 못했어요. 다시 인증해 주세요.')
    }
  }

  const isValid = verifyStatus === 'success'

  return (
    <div className='myEdit-container'>
      <div className='container-content'>
        <p className='myEdit-title'>휴대폰 번호를 입력해주세요</p>

        <div className='myEdit-inputContainer'>
          <p className='inputContainer-name'>휴대폰 번호</p>
          <div className={`inputContainer-input ${phoneNumber ? 'has-value' : ''} ${isCodeSent ? 'sent' : ''}`}>
            <input
              type='tel'
              className='input-field'
              placeholder='010-1234-5678'
              value={phoneNumber}
              onChange={handleChangePhone}
              maxLength={13}
              readOnly={isCodeSent}
            />
            {isCodeSent && (
              <div className={`input-resend ${verifyStatus === 'error' || timeLeft === 0 ? 'error' : ''}`} onClick={handleResend}>
                <p className='resend-text'>인증문자 재전송</p>
              </div>
            )}
          </div>
        </div>

        <div className={`myEdit-inputContainer ${isCodeSent ? 'fade-in' : ''}`} style={{ display: isCodeSent ? 'flex' : 'none' }}>
          <div className={`inputContainer-input ${certNum ? 'has-value' : ''} ${verifyStatus === 'error' ? 'error' : ''}`}>
            <input
              type='text'
              inputMode='numeric'
              className='input-field'
              placeholder='인증문자 6자리'
              value={certNum}
              onChange={handleChangeCert}
              maxLength={6}
              readOnly={certNum.length === 6}
            />
            {verifyStatus ? (
              <div className={`input-verify ${verifyStatus}`}>
                <img className='verify-icon' src={verifyStatus === 'success' ? iconCheckCircle : iconXCircle} alt='' />
                <p className='verify-text'>{verifyStatus === 'success' ? '인증이 완료되었어요' : '일치하지 않아요'}</p>
              </div>
            ) : (
              <div className='input-time'>
                <p className='time-text'>{formatTime(timeLeft)} 남음</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {!isCodeSent ? (
        <button
          className={`myEdit-submit ${isValidPhone ? 'active' : ''}`}
          disabled={!isValidPhone}
          onClick={handleSendCode}
        >
          인증 문자 받기
        </button>
      ) : (
        <button
          className={`myEdit-submit ${isValid ? 'active' : ''}`}
          disabled={!isValid}
          onClick={handleSubmit}
        >
          변경 완료
        </button>
      )}
    </div>
  )
}
