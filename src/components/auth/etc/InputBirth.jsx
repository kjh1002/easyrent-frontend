const currentYear = new Date().getFullYear()

const getMaxDays = (y, m) => {
  if (!y || !m) return 31
  return new Date(y, m, 0).getDate()
}

export default function InputBirth({ year, month, day, setYear, setMonth, setDay, visible, locked = false }) {
  const yearNum = parseInt(year, 10)
  const monthNum = parseInt(month, 10)
  const dayNum = parseInt(day, 10)
  const maxDays = getMaxDays(yearNum, monthNum)

  // 이벤트 처리
  const handleChangeYear = (e) => {
    if (locked) return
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

      setYear(finalValue)
      const newMaxDays = getMaxDays(parseInt(finalValue, 10), monthNum)
      if (dayNum > newMaxDays) {
        setDay(String(newMaxDays))
      }
    }
  }

  const handleChangeMonth = (e) => {
    if (locked) return
    const value = e.target.value
    if (value === '' || (/^\d{0,2}$/.test(value) && parseInt(value, 10) <= 12 && parseInt(value, 10) > 0)) {
      setMonth(value)
      const newMaxDays = getMaxDays(yearNum, parseInt(value, 10))
      if (dayNum > newMaxDays) {
        setDay(String(newMaxDays))
      }
    }
  }

  const handleChangeDay = (e) => {
    if (locked) return
    const value = e.target.value
    if (value === '' || (/^\d{0,2}$/.test(value) && parseInt(value, 10) <= maxDays && parseInt(value, 10) > 0)) {
      setDay(value)
    }
  }

  return (
    <div className={`inputgroup-birth ${visible ? 'fade-in' : ''}`} style={{ display: visible ? 'flex' : 'none' }}>
      <div className={`etc-input ${year ? 'has-value' : ''}`}>
        <input
          type='text'
          inputMode='numeric'
          className='input-field'
          placeholder='년도'
          value={year}
          onChange={handleChangeYear}
          readOnly={locked}
        />
      </div>
      <div className={`etc-input ${month ? 'has-value' : ''}`}>
        <input
          type='text'
          inputMode='numeric'
          className='input-field'
          placeholder='월'
          value={month}
          onChange={handleChangeMonth}
          readOnly={locked}
        />
      </div>
      <div className={`etc-input ${day ? 'has-value' : ''}`}>
        <input
          type='text'
          inputMode='numeric'
          className='input-field'
          placeholder='일'
          value={day}
          onChange={handleChangeDay}
          readOnly={locked}
        />
      </div>
    </div>
  )
}
