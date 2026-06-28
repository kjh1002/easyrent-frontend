import { useState } from 'react'

import HeaderSimple from '../_common/HeaderSimple'
import { formatToKoreanWon, formatNumberWithComma } from '../../js/funtions/format/currency'

import '../../styles/moneyCalc/SalaryMoneyCalc.css'

export default function SalaryMoneyCalc({ onNext }) {
  const [salary, setSalary] = useState('')

  const numericValue = parseInt(salary.replace(/,/g, ''), 10) || 0
  const isValid = numericValue > 0

  const handleChange = (e) => {
    setSalary(formatNumberWithComma(e.target.value))
  }

  const handleSubmit = () => {
    if (!isValid) return
    onNext?.(numericValue)
  }

  return (
    <div className='moneyCalcSalary'>
      <HeaderSimple title={'내 돈 계산기'} />

      <div className='moneyCalcSalary-content'>
        <div className='content-text'>
          <p className='text-title'>이번 달 월급은 얼마인가요?</p>
          <span className='text-description'>본인 월급 금액을 입력해주세요</span>
        </div>

        <div className='content-inputGroup'>
          <div className='inputGroup-input'>
            <div className='input-title'>
              <p className='title-text'>월급 금액</p>
            </div>
            <div className={`input-container ${salary ? 'has-value' : ''}`}>
              <input
                type='text'
                inputMode='numeric'
                className='input-field'
                placeholder='숫자만 입력'
                value={salary}
                onChange={handleChange}
              />
              <span className='input-unit'>원</span>
            </div>
            <p className={`input-description ${isValid ? 'active' : ''}`}>
              {formatToKoreanWon(salary)}
            </p>
          </div>
        </div>
      </div>

      <div className='moneyCalcSalary-footer'>
        <button
          className={`moneyCalcSalary-button ${isValid ? 'active' : ''}`}
          disabled={!isValid}
          onClick={handleSubmit}
        >
          다음
        </button>
      </div>
    </div>
  )
}
