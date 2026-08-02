import { useState, useEffect } from 'react'

import iconCheckCircle from '@img/signUp/check-circle.svg'
import iconCheckCircleBlue from '@img/signUp/check-circle-blue.svg'
import { useKoreanInput } from '../../../js/hooks/useKoreanInput'
import '../../../styles/payContract/3rd/SetLessorName.css'

export default function SetLessorName({ data, onDataChange }) {
  const lessorNameInput = useKoreanInput(data?.lessorName || '')
  const depositorNameInput = useKoreanInput(data?.depositorName || '')
  const lessorName = lessorNameInput.value
  const depositorName = depositorNameInput.value
  const [isCorporation, setIsCorporation] = useState(data?.isCorporation || false)
  const [isDifferentDepositor, setIsDifferentDepositor] = useState(data?.isDifferentDepositor || false)

  useEffect(() => {
    onDataChange?.({ lessorName, depositorName, isCorporation, isDifferentDepositor })
  }, [lessorName, depositorName, isCorporation, isDifferentDepositor, onDataChange])

  const handleCorporationToggle = () => {
    setIsCorporation(!isCorporation)
  }

  const handleDifferentDepositorToggle = () => {
    const newValue = !isDifferentDepositor
    setIsDifferentDepositor(newValue)
    if (!newValue) depositorNameInput.setValue('')
  }

  return (
    <div className='setThird-setLessorName'>
      <div className='setLessorName-input'>
        <div className='input-title'>
          <p className='title-text'>임대인 정보</p>
        </div>
        <div className={`input-container ${lessorName ? 'has-value' : ''}`}>
          <input
            type='text'
            className='input-field'
            placeholder='임대인 이름 입력'
            value={lessorName}
            onChange={lessorNameInput.onChange}
            onCompositionStart={lessorNameInput.onCompositionStart}
            onCompositionEnd={lessorNameInput.onCompositionEnd}
            onBlur={lessorNameInput.onBlur}
            lang='ko'
            autoComplete='off'
          />
        </div>
      </div>
      <div className='setLessorName-selectGroup'>
        <div className='selectGroup-select' onClick={handleCorporationToggle} style={{ cursor: 'pointer' }}>
          <p className={`select-text ${isCorporation ? 'active' : ''}`}>임대인 유형이 법인이에요</p>
          <img className='select-icon' src={isCorporation ? iconCheckCircleBlue : iconCheckCircle} alt="" />
        </div>
        <div className='selectGroup-select' onClick={handleDifferentDepositorToggle} style={{ cursor: 'pointer' }}>
          <p className={`select-text ${isDifferentDepositor ? 'active' : ''}`}>임대인과 예금주 이름이 달라요</p>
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
              onChange={depositorNameInput.onChange}
              onCompositionStart={depositorNameInput.onCompositionStart}
              onCompositionEnd={depositorNameInput.onCompositionEnd}
              onBlur={depositorNameInput.onBlur}
              lang='ko'
              autoComplete='off'
            />
          </div>
        </div>
      )}
    </div>
  )
}
