import { useState } from 'react'

import iconCheckCircle from '@img/signUp/check-circle.svg'
import iconCheckCircleBlue from '@img/signUp/check-circle-blue.svg'
import '../../../styles/payContract/3rd/SetLessorName.css'

export default function SetLessorName({ data, onDataChange }) {
  const [lessorName, setLessorName] = useState(data?.lessorName || '')
  const [depositorName, setDepositorName] = useState(data?.depositorName || '')
  const [isCorporation, setIsCorporation] = useState(data?.isCorporation || false)
  const [isDifferentDepositor, setIsDifferentDepositor] = useState(data?.isDifferentDepositor || false)

  const handleLessorNameChange = (e) => {
    const value = e.target.value
    setLessorName(value)
    onDataChange?.({ lessorName: value, depositorName, isCorporation, isDifferentDepositor })
  }

  const handleDepositorNameChange = (e) => {
    const value = e.target.value
    setDepositorName(value)
    onDataChange?.({ lessorName, depositorName: value, isCorporation, isDifferentDepositor })
  }

  const handleCorporationToggle = () => {
    const newValue = !isCorporation
    setIsCorporation(newValue)
    onDataChange?.({ lessorName, depositorName, isCorporation: newValue, isDifferentDepositor })
  }

  const handleDifferentDepositorToggle = () => {
    const newValue = !isDifferentDepositor
    setIsDifferentDepositor(newValue)
    if (!newValue) setDepositorName('')
    onDataChange?.({ lessorName, depositorName: newValue ? depositorName : '', isCorporation, isDifferentDepositor: newValue })
  }

  return (
    <div className='setThird-setLessorName'>
      <div className='setLessorName-input'>
        <div className='input-title'>
          <p className='title-text'>집주인 정보</p>
        </div>
        <div className={`input-container ${lessorName ? 'has-value' : ''}`}>
          <input
            type='text'
            className='input-field'
            placeholder='집주인 이름 입력'
            value={lessorName}
            onChange={handleLessorNameChange}
          />
        </div>
      </div>
      <div className='setLessorName-selectGroup'>
        <div className='selectGroup-select' onClick={handleCorporationToggle} style={{ cursor: 'pointer' }}>
          <p className={`select-text ${isCorporation ? 'active' : ''}`}>집주인 유형이 법인이에요</p>
          <img className='select-icon' src={isCorporation ? iconCheckCircleBlue : iconCheckCircle} alt="" />
        </div>
        <div className='selectGroup-select' onClick={handleDifferentDepositorToggle} style={{ cursor: 'pointer' }}>
          <p className={`select-text ${isDifferentDepositor ? 'active' : ''}`}>집주인과 예금주 이름이 달라요</p>
          <img className='select-icon' src={isDifferentDepositor ? iconCheckCircleBlue : iconCheckCircle} alt="" />
        </div>
      </div>
      {isDifferentDepositor && (
        <div className='setLessorName-input depositor-input'>
          <div className={`input-container ${depositorName ? 'has-value' : ''}`}>
            <input
              type='text'
              className='input-field'
              placeholder='예금주 이름 입력'
              value={depositorName}
              onChange={handleDepositorNameChange}
            />
          </div>
        </div>
      )}
    </div>
  )
}
