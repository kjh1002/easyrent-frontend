import { useState } from 'react'
import '../../styles/auth/ETC.css'
import InputEmail from './etc/InputEmail'
import InputBirth from './etc/InputBirth'
import { validateEmail, validateBirth } from '../../js/funtions/auth/validators'
import InputReference from './etc/InputReference'

/** "2000-10-19" → { year, month, day } */
function parseBirth(birthStr) {
  if (!birthStr || typeof birthStr !== 'string') return { year: '', month: '', day: '' }
  const [y, m, d] = String(birthStr).trim().split('-')
  return { year: y || '', month: m || '', day: d || '' }
}

export default function ETC({ onNext, initialEmail = '', initialBirth = '', initialRefCode = '' }) {
  const { year: iy, month: im, day: id } = parseBirth(initialBirth)
  const [email, setEmail] = useState(initialEmail)
  const [year, setYear] = useState(iy)
  const [month, setMonth] = useState(im)
  const [day, setDay] = useState(id)
  const [code, setCode] = useState(initialRefCode)

  const isValidEmail = validateEmail(email)
  const isValidBirth = validateBirth(year, month, day)

  const handleSubmit = () => {
    if (isValidEmail && isValidBirth) {
      const birthDate = `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`
      onNext({ email, birthDate, code })
    }
  }

  return (
    <div className='signUp-etc'>
      <div className='etc-title'>
        <p className='title-text'>원활한 서비스를 위해<br /><span className='text-highlight'>추가 정보</span>를 입력해주세요</p>
        <p className='title-sub'>본인 정보를 입력해주세요</p>
      </div>

      <div className='etc-inputgroup'>
        <InputEmail email={email} setEmail={setEmail} />
        <InputBirth
          year={year}
          month={month}
          day={day}
          setYear={setYear}
          setMonth={setMonth}
          setDay={setDay}
          visible={isValidEmail}
        />
        <InputReference code={code} setCode={setCode} visible={isValidBirth} />
      </div>

      <button
        className={`etc-button ${(isValidEmail && isValidBirth) ? 'active' : ''}`}
        disabled={!isValidEmail || !isValidBirth}
        onClick={handleSubmit}
      >
        {isValidBirth ? '완료' : '다음'}
      </button>
    </div>
  )
}
