import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import { updateUserBirthDate } from '../../js/apis/user/info'
import { currentYear, getMaxDays, validateBirth } from '../../js/funtions/auth/validators'

import '../../styles/myEdit/MyEditContainer.css'

function parseBirthDate(birthDate) {
  if (!birthDate) return { year: '', month: '', day: '' }

  // ISO 8601 형식 (YYYY-MM-DD) 처리
  if (birthDate.includes('-')) {
    const [year, month, day] = birthDate.split('-')
    return { year, month, day }
  }

  // 한글 형식 (YYYY년 MM월 DD일) 처리
  const match = birthDate.match(/(\d+)년\s*(\d+)월\s*(\d+)일/)
  if (match) {
    return { year: match[1], month: match[2], day: match[3] }
  }

  return { year: '', month: '', day: '' }
}

export default function EditBirth() {
  const location = useLocation()
  const navigate = useNavigate()
  const defaultValue = location.state?.defaultValue || ''
  const { year, month, day } = parseBirthDate(defaultValue)

  const [birthYear, setBirthYear] = useState(year)
  const [birthMonth, setBirthMonth] = useState(month)
  const [birthDay, setBirthDay] = useState(day)

  const yearNum = parseInt(birthYear, 10)
  const monthNum = parseInt(birthMonth, 10)
  const dayNum = parseInt(birthDay, 10)
  const maxDays = getMaxDays(yearNum, monthNum)

  const handleChangeYear = (e) => {
    const value = e.target.value
    if (value === '' || /^\d{0,4}$/.test(value)) {
      const numValue = parseInt(value, 10)
      let finalValue = value
      if (value.length === 4 && numValue < 1900) {
        finalValue = '1900'
      }
      if (numValue > currentYear) {
        finalValue = currentYear.toString()
      }

      setBirthYear(finalValue)
      const newMaxDays = getMaxDays(parseInt(finalValue, 10), monthNum)
      if (dayNum > newMaxDays) {
        setBirthDay(String(newMaxDays))
      }
    }
  }

  const handleChangeMonth = (e) => {
    const value = e.target.value
    if (value === '' || (/^\d{0,2}$/.test(value) && parseInt(value, 10) <= 12 && parseInt(value, 10) > 0)) {
      setBirthMonth(value)
      const newMaxDays = getMaxDays(yearNum, parseInt(value, 10))
      if (dayNum > newMaxDays) {
        setBirthDay(String(newMaxDays))
      }
    }
  }

  const handleChangeDay = (e) => {
    const value = e.target.value
    if (value === '' || (/^\d{0,2}$/.test(value) && parseInt(value, 10) <= maxDays && parseInt(value, 10) > 0)) {
      setBirthDay(value)
    }
  }

  const handleSubmit = async () => {
    // ISO 8601 형식으로 변환 (YYYY-MM-DD)
    const paddedMonth = birthMonth.padStart(2, '0')
    const paddedDay = birthDay.padStart(2, '0')
    const birthDate = `${birthYear}-${paddedMonth}-${paddedDay}`

    await updateUserBirthDate(birthDate)
    navigate('/my/detail', { state: { type: '생년월일', status: 'success' } })
  }

  const hasChanged = birthYear !== year || birthMonth !== month || birthDay !== day
  const isValid = hasChanged && validateBirth(birthYear, birthMonth, birthDay)

  return (
    <div className='myEdit-container'>
      <div className='container-content'>
        <p className='myEdit-title'>생년월일을 입력해주세요</p>

        <div className='myEdit-inputContainer'>
          <p className='inputContainer-name'>생년월일</p>
          <div className='myEdit-birthInput'>
            <div className={`inputContainer-input ${birthYear ? 'has-value' : ''}`}>
              <input
                type='text'
                inputMode='numeric'
                className='input-field birth'
                placeholder='년도'
                value={birthYear}
                onChange={handleChangeYear}
              />
            </div>
            <div className={`inputContainer-input ${birthMonth ? 'has-value' : ''}`}>
              <input
                type='text'
                inputMode='numeric'
                className='input-field birth'
                placeholder='월'
                value={birthMonth}
                onChange={handleChangeMonth}
              />
            </div>
            <div className={`inputContainer-input ${birthDay ? 'has-value' : ''}`}>
              <input
                type='text'
                inputMode='numeric'
                className='input-field birth'
                placeholder='일'
                value={birthDay}
                onChange={handleChangeDay}
              />
            </div>
          </div>
        </div>
      </div>

      <button className={`myEdit-submit ${isValid ? 'active' : ''}`} disabled={!isValid} onClick={handleSubmit}>변경 완료</button>
    </div >
  )
}
