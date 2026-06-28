import { useState, useEffect, useMemo } from 'react'

import { formatToKoreanWon, formatNumberWithComma } from '../../js/funtions/format/currency'

import '../../styles/gasBillAdd/ContentGasBillAdd.css'

// 현재 월 포함 직전 3개월. 5월이면 [3, 4, 5].
function getRecentMonths() {
  const now = new Date()
  const months = []
  for (let i = 2; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
    months.push(d.getMonth() + 1)
  }
  return months
}

export default function ContentGasBillAdd({ onValidChange, onDataChange }) {
  const months = useMemo(() => getRecentMonths(), [])

  const [bills, setBills] = useState(() =>
    months.map(() => '')
  )

  const handleChange = (index, e) => {
    const formatted = formatNumberWithComma(e.target.value)
    setBills((prev) => {
      const next = [...prev]
      next[index] = formatted
      return next
    })
  }

  useEffect(() => {
    const isValid = bills.every((v) => {
      const num = parseInt(v.replace(/,/g, ''), 10) || 0
      return num >= 1000
    })
    onValidChange?.(isValid)
  }, [bills, onValidChange])

  useEffect(() => {
    const data = months.map((month, i) => ({
      month,
      value: bills[i],
    }))
    onDataChange?.(data)
  }, [bills, months, onDataChange])

  return (
    <div className='gasBillAdd-content'>
      <div className='content-text'>
        <p className='text-title'>다음 달 가스비, 얼마나 나올까요?</p>
        <span className='text-description'>최근 3개월 요금만 입력하면{'\n'}다음 달 청구될 요금을 예측해 드립니다.</span>
      </div>

      <div className='content-inputGroup'>
        {months.map((month, index) => (
          <div className='inputGroup-input' key={month}>
            <div className='input-title'>
              <p className='title-text'>{month}월 청구 요금</p>
            </div>
            <div className={`input-container ${bills[index] ? 'has-value' : ''}`}>
              <input
                type='text'
                inputMode='numeric'
                className='input-field'
                placeholder='숫자만 입력'
                value={bills[index]}
                onChange={(e) => handleChange(index, e)}
              />
              <span className={`input-unit ${bills[index] ? 'has-value' : ''}`}>원</span>
            </div>
            <p className={`input-description ${bills[index] ? 'has-value' : ''}`}>{formatToKoreanWon(bills[index])}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
