import React, { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import { updateUserName, getDisplayName } from '../../js/apis/user/info'
import { useKoreanInput } from '../../js/hooks/useKoreanInput'

import iconCheckCircle from '@img/signUp/check-circle.svg'
import iconCheckCircleBlue from '@img/signUp/check-circle-blue.svg'

import '../../styles/myEdit/MyEditContainer.css'

export default function EditName() {
  const location = useLocation()
  const navigate = useNavigate()
  const defaultValue = location.state?.defaultValue || ''

  const [isSelected, setIsSelected] = useState(false)
  const [defaultDisplayName, setDefaultDisplayName] = useState('')

  const nameInput = useKoreanInput(defaultValue)
  const displayNameInput = useKoreanInput('')

  useEffect(() => {
    const fetchDisplayName = async () => {
      const response = await getDisplayName()
      if (response.displayName) {
        setIsSelected(true)
        displayNameInput.setValue(response.displayName)
        setDefaultDisplayName(response.displayName)
      }
    }
    fetchDisplayName()
  }, [])

  const handleSelectClick = () => {
    displayNameInput.setValue('')
    setIsSelected(!isSelected)
  }

  const handleSubmit = async () => {
    await updateUserName(nameInput.value, isSelected ? displayNameInput.value : null)
    navigate('/my/detail', { state: { type: '이름', status: 'success' } })
  }

  const hasChanged = nameInput.value !== defaultValue || displayNameInput.value !== defaultDisplayName
  const isValid = nameInput.value && hasChanged && (!isSelected || displayNameInput.value)

  return (
    <div className='myEdit-container'>
      <div className='container-content'>
        <p className='myEdit-title'>이름을 입력해주세요</p>

        <div className='myEdit-inputContainer'>
          <p className='inputContainer-name'>이름</p>
          <div className={`inputContainer-input ${nameInput.value ? 'has-value' : ''}`}>
            <input
              type='text'
              className='input-field'
              placeholder='이름'
              value={nameInput.value}
              onChange={nameInput.onChange}
              onCompositionStart={nameInput.onCompositionStart}
              onCompositionEnd={nameInput.onCompositionEnd}
              onBlur={nameInput.onBlur}
              lang='ko'
              autoComplete='off'
            />
          </div>
        </div>

        <div className='myEdit-checkContainer'>
          <div className='checkContainer' onClick={handleSelectClick} style={{ cursor: 'pointer' }}>
            <div className='checkContainer-check'>
              <p className='check-title' style={{ color: isSelected ? 'var(--color-primary)' : undefined }}>통장 표시 이름 설정</p>
              <img src={isSelected ? iconCheckCircleBlue : iconCheckCircle} className='check-icon' alt="" />
            </div>
            <p className='checkContainer-description'>임대인 통장에 표시될 이름을 별도로 저장</p>
          </div>

          <div className={`myEdit-inputContainer ${isSelected ? 'fade-in' : ''}`} style={{ display: isSelected ? 'flex' : 'none' }}>
            <p className='inputContainer-name'>통장 표시 이름</p>
            <div className={`inputContainer-input ${displayNameInput.value ? 'has-value' : ''}`}>
              <input
                type='text'
                className='input-field'
                placeholder='통장에 표시할 이름'
                value={displayNameInput.value}
                onChange={displayNameInput.onChange}
                onCompositionStart={displayNameInput.onCompositionStart}
                onCompositionEnd={displayNameInput.onCompositionEnd}
                onBlur={displayNameInput.onBlur}
                lang='ko'
                autoComplete='off'
              />
            </div>
          </div>
        </div>
      </div>
      
      <button className={`myEdit-submit ${isValid ? 'active' : ''}`} disabled={!isValid} onClick={handleSubmit}>변경 완료</button>
    </div>
  )
}
