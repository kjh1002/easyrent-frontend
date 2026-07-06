import { useState, useEffect, useRef } from 'react'

import iconCheckCircle from '@img/signUp/check-circle.svg'
import iconCheckCircleBlue from '@img/signUp/check-circle-blue.svg'

import { formatToKoreanWon, formatNumberWithComma } from '../../js/funtions/format/currency'
import { useKoreanInput } from '../../js/hooks/useKoreanInput'

import '../../styles/payContract/SetFirst.css'

export default function SetFirst({ data, onValidChange, onDataChange }) {
  const nameInput = useKoreanInput(data?.name || '')
  const name = nameInput.value

  const [rent, setRent] = useState(data?.rent || '')
  const [hasManagementFee, setHasManagementFee] = useState(data?.hasManagementFee || false)
  const [showManagementFee, setShowManagementFee] = useState(data?.hasManagementFee || false)
  const [managementFee, setManagementFee] = useState(data?.managementFee || '')

  // data prop 동기화: 우리가 보낸 객체가 그대로 돌아온 echo는 생략, 외부 로드(draft/수정 모드)만 반영
  const lastEmittedDataRef = useRef(null)
  useEffect(() => {
    if (data && data !== lastEmittedDataRef.current) {
      setRent(data.rent || '')
      setHasManagementFee(data.hasManagementFee || false)
      setShowManagementFee(data.hasManagementFee || false)
      setManagementFee(data.managementFee || '')
    }
  }, [data])

  useEffect(() => {
    if (hasManagementFee) {
      setShowManagementFee(true)
    }
  }, [hasManagementFee])

  useEffect(() => {
    const rentNumber = parseInt(rent.replace(/,/g, ''), 10) || 0
    const managementFeeNumber = parseInt(managementFee.replace(/,/g, ''), 10) || 0
    const isValid = name.trim().length >= 2 && rentNumber >= 1000 && (!hasManagementFee || managementFeeNumber >= 1000)
    onValidChange?.(isValid)
  }, [name, rent, hasManagementFee, managementFee, onValidChange])

  useEffect(() => {
    const payload = { name, rent, hasManagementFee, managementFee }
    lastEmittedDataRef.current = payload
    onDataChange?.(payload)
  }, [name, rent, hasManagementFee, managementFee, onDataChange])

  const handleManagementFeeToggle = () => {
    if (hasManagementFee) {
      setHasManagementFee(false)
      setTimeout(() => {
        setShowManagementFee(false)
        setManagementFee('')
      }, 300)
    } else {
      setHasManagementFee(true)
    }
  }

  const handleRentChange = (e) => {
    const formatted = formatNumberWithComma(e.target.value)
    setRent(formatted)
  }

  const handleManagementFeeChange = (e) => {
    const formatted = formatNumberWithComma(e.target.value)
    setManagementFee(formatted)
  }

  return (
    <div className='payContract-setAmount'>
      <div className='setAmount-text'>
        <p className='text-title'>임차인 정보와 월세를 입력하세요</p>
        <p className='text-description'>본인 정보와 월세 금액을 입력해주세요</p>
      </div>

      <div className='setAmount-inputGroup'>
        <div className='inputGroup-input'>
          <div className='input-title'>
            <p className='title-text'>입금 시 표시될 이름</p>
          </div>
          <div className={`input-container ${name ? 'has-value' : ''}`}>
            <input
              type='text'
              className='input-field'
              placeholder='이름 입력'
              value={name}
              onChange={nameInput.onChange}
              onCompositionStart={nameInput.onCompositionStart}
              onCompositionEnd={nameInput.onCompositionEnd}
              onBlur={nameInput.onBlur}
              lang='ko'
              autoComplete='off'
            />
          </div>
        </div>

        <div className='inputGroup-input'>
          <div className='input-title'>
            <p className='title-text'>월세 금액</p>
          </div>
          <div className={`input-container ${rent ? 'has-value' : ''}`}>
            <input
              type='text'
              inputMode='numeric'
              className='input-field'
              placeholder='숫자만 입력'
              value={rent}
              onChange={handleRentChange}
            />
            <span className={`input-unit ${rent ? 'has-value' : ''}`}>원</span>
          </div>
          <p className='input-description'>{formatToKoreanWon(rent)}</p>
        </div>

        <div className='inputGroup-input'>
          <div className='input-title'>
            <p className='title-text'>매월 납부하는 고정 관리비</p>
            <div className='title-select' onClick={handleManagementFeeToggle} style={{ cursor: 'pointer' }}>
              <p className='select-text'>있어요</p>
              <img className='select-image' src={hasManagementFee ? iconCheckCircleBlue : iconCheckCircle} alt="" />
            </div>
          </div>
          <div className={`input-managementFee ${hasManagementFee ? 'fade-in' : 'fade-out'}`} style={{ display: showManagementFee ? 'block' : 'none' }}>
            <div className={`input-container ${managementFee ? 'has-value' : ''}`}>
              <input
                type='text'
                inputMode='numeric'
                className='input-field'
                placeholder='숫자만 입력'
                value={managementFee}
                onChange={handleManagementFeeChange}
              />
              <span className={`input-unit ${managementFee ? 'has-value' : ''}`}>원</span>
            </div>
            <p className='input-description'>{formatToKoreanWon(managementFee)}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
