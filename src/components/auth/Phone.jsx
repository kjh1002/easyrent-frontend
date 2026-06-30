import { useState, useEffect, useRef } from 'react'
import '../../styles/auth/Phone.css'
import { sendVerificationCode, resendVerificationCode, verifyCode } from '../../js/apis/user/phone'
import { normalizePhoneNumber } from '../../js/funtions/format/phone'
import iconCheckCircle from '@img/signUp/icon-check-circle.svg'
import iconXCircle from '@img/signUp/icon-x-circle.svg'

const RESEND_COOLDOWN = 60
const VALID_TIME = 300

/** 숫자만 넣어도 하이픈 포맷 (010-xxxx-xxxx) */
function formatPhoneDisplay(value) {
  const numbers = (value || '').replace(/\D/g, '')
  if (numbers.length <= 3) return numbers
  if (numbers.length <= 7) return `${numbers.slice(0, 3)}-${numbers.slice(3)}`
  return `${numbers.slice(0, 3)}-${numbers.slice(3, 7)}-${numbers.slice(7, 11)}`
}

export default function Phone({ onNext, onToast, initialPhone = '' }) {
  const [phoneNumber, setPhoneNumber] = useState(() => formatPhoneDisplay(normalizePhoneNumber(initialPhone)))
  const [certNum, setCertNum] = useState('')
  const [isCodeSent, setIsCodeSent] = useState(false)
  const [verifyStatus, setVerifyStatus] = useState(null)
  const [verifyResult, setVerifyResult] = useState(null) // { verifyToken, expiresIn }
  const [timeLeft, setTimeLeft] = useState(0)
  const timerRef = useRef(null)

  const formatPhoneNumber = (value) => formatPhoneDisplay(value)

  const isValidPhone = phoneNumber.replace(/[^\d]/g, '').length === 11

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
          setVerifyStatus('success')
          setVerifyResult({ verifyToken: result.verifyToken, expiresIn: result.expiresIn })
        } else {
          if (timerRef.current) clearInterval(timerRef.current)
          setTimeLeft(0)
          setVerifyStatus('error')
          setVerifyResult(null)
        }
      } catch {
        if (timerRef.current) clearInterval(timerRef.current)
        setTimeLeft(0)
        setVerifyStatus('error')
        setVerifyResult(null)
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
  // 중복 가입 번호 등 발송 차단 에러를 토스트로 안내
  const handleSendError = (err) => {
    const code = err?.response?.data?.code
    const status = err?.response?.status
    if (code === 'PHONE_ALREADY_EXISTS' || code === 'ALREADY_REGISTERED_OTHER_SOCIAL' || status === 409) {
      onToast?.('이미 가입된 전화번호예요')
    } else {
      onToast?.()
    }
  }

  const handleSendCode = async () => {
    if (!isCodeSent && isValidPhone) {
      try {
        await sendVerificationCode(phoneNumber, 'SIGNUP')
        setIsCodeSent(true)
        startTimer()
      } catch (err) {
        handleSendError(err)
      }
    }
  }

  const handleResend = async () => {
    if (verifyStatus === 'success') return
    if (timeLeft > VALID_TIME - RESEND_COOLDOWN) {
      onToast?.()
      return
    }
    try {
      await resendVerificationCode(phoneNumber, 'SIGNUP')
    } catch (err) {
      handleSendError(err)
      return
    }
    setCertNum('')
    setVerifyStatus(null)
    setVerifyResult(null)
    startTimer()
  }

  const handleVerify = () => {
    if (verifyStatus === 'success') {
      const digits = phoneNumber.replace(/[^\d]/g, '')
      onNext({
        phoneNumber: digits,
        verifyToken: verifyResult?.verifyToken,
        expiresIn: verifyResult?.expiresIn
      })
    }
  }

  //타이머 초기화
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

  return (
    <div className='signUp-phone'>
      <div className='phone-title'>
        <p className='title-text'><span className='text-highlight'>휴대폰 번호</span>로<br />간편하게 가입해요</p>
        <p className='title-sub'>본인 명의의 번호를 입력해주세요</p>
      </div>

      <div className='phone-inputgroup'>
        <div className={`phone-input ${phoneNumber ? 'has-value' : ''} ${isCodeSent ? 'sent' : ''}`}>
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
        <div className={`phone-input ${certNum ? 'has-value' : ''} ${verifyStatus === 'error' ? 'error' : ''} ${isCodeSent ? 'fade-in' : ''}`} style={{ display: isCodeSent ? 'flex' : 'none' }}>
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

      <button
        className={`phone-button ${isCodeSent ? (verifyStatus === 'success' ? 'active' : '') : (isValidPhone ? 'active' : '')}`}
        disabled={isCodeSent ? verifyStatus !== 'success' : !isValidPhone}
        onClick={isCodeSent ? handleVerify : handleSendCode}
      >
        {isCodeSent ? '인증 확인' : '인증 문자 받기'}
      </button>
    </div>
  )
}
