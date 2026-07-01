import { useState } from 'react'
import iconCheckCircle from '@img/signUp/check-circle.svg'
import iconCheckCircleBlue from '@img/signUp/check-circle-blue.svg'
import '../../../styles/auth/ETC.css'

export default function InputReference({ code, setCode, visible }) {
  const [isSelected, setIsSelected] = useState(Boolean(code))

  const handleChange = (e) => {
    setCode(e.target.value)
  }

  const handleSelectClick = () => {
    setCode('')
    setIsSelected(!isSelected)
  }

  return (
    <div className={`inputgroup-reference ${visible ? 'fade-in' : ''}`} style={{ display: visible ? 'block' : 'none' }}>
      <div className='etc-select' onClick={handleSelectClick} style={{ cursor: 'pointer' }}>
        <p className='select-text' style={{ color: isSelected ? 'var(--color-primary)' : undefined }}>추천인이 있으신가요?</p>
        <img src={isSelected ? iconCheckCircleBlue : iconCheckCircle} className='select-icon' alt="" />
      </div>
      <div className={`etc-input ${code ? 'has-value' : ''} ${isSelected ? 'fade-in' : ''}`} style={{ display: isSelected ? 'flex' : 'none' }}>
        <input
          type='text'
          className='input-field'
          placeholder='추천인 코드'
          value={code}
          onChange={handleChange}
        />
      </div>
    </div>
  )
}
