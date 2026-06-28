import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import { updateUserEmail } from '../../js/apis/user/info'
import { validateEmail } from '../../js/funtions/auth/validators'

import '../../styles/myEdit/MyEditContainer.css'

export default function EditEmail() {
  const location = useLocation()
  const navigate = useNavigate()
  const defaultValue = location.state?.defaultValue || ''

  const [email, setEmail] = useState(defaultValue)

  const handleSubmit = async () => {
    await updateUserEmail(email)
    navigate('/my/detail', { state: { type: '이메일', status: 'success' } })
  }

  const hasChanged = email !== defaultValue
  const isValid = email && hasChanged && validateEmail(email)

  return (
    <div className='myEdit-container'>
      <div className='container-content'>
        <p className='myEdit-title'>이메일을 입력해주세요</p>

        <div className='myEdit-inputContainer'>
          <p className='inputContainer-name'>이메일</p>
          <div className={`inputContainer-input ${email ? 'has-value' : ''}`}>
            <input
              type='email'
              className='input-field'
              placeholder='이메일'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>
      </div>

      <button className={`myEdit-submit ${isValid ? 'active' : ''}`} disabled={!isValid} onClick={handleSubmit}>변경 완료</button>
    </div>
  )
}
