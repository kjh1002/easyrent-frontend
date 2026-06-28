import { useState, useEffect, useRef } from 'react'

import { formatToKoreanWon, formatNumberWithComma } from '../../../js/funtions/format/currency'

import '../../../styles/payContract/4th/SetFourth.css'

export default function SetFourth({ data, onValidChange, onFourthDataChange }) {
  const [contractRent, setContractRent] = useState(data?.contractRent || '')
  const [isAmountDifferent, setIsAmountDifferent] = useState(data?.isAmountDifferent ?? null)
  const [isContractExtended, setIsContractExtended] = useState(data?.isContractExtended ?? null)

  // data prop이 변경될 때 내부 state 동기화
  const isSyncingFromProp = useRef(false)
  useEffect(() => {
    if (data) {
      isSyncingFromProp.current = true
      setContractRent(data.contractRent || '')
      setIsAmountDifferent(data.isAmountDifferent ?? null)
      setIsContractExtended(data.isContractExtended ?? null)
      setTimeout(() => { isSyncingFromProp.current = false }, 0)
    }
  }, [data])

  useEffect(() => {
    const contractRentNumber = parseInt(contractRent.replace(/,/g, ''), 10) || 0
    const isAmountValid = isAmountDifferent === false || (isAmountDifferent === true && contractRentNumber >= 1000)
    const isExtendedValid = isContractExtended !== null
    onValidChange?.(isAmountValid && isExtendedValid)
  }, [isAmountDifferent, contractRent, isContractExtended, onValidChange])

  useEffect(() => {
    if (!isSyncingFromProp.current) {
      onFourthDataChange?.({ isAmountDifferent, contractRent, isContractExtended })
    }
  }, [isAmountDifferent, contractRent, isContractExtended, onFourthDataChange])

  const handleContractRentChange = (e) => {
    const formatted = formatNumberWithComma(e.target.value)
    setContractRent(formatted)
  }

  return (
    <div className='payContract-setFourth'>
      <div className='setFourth-text'>
        <p className='text-title'>계약서 정보를 확인하세요</p>
        <p className='text-description'>계약서 관련 정보를 확인해주세요</p>
      </div>
      <div className='setFourth-selectSection'>
        <div className='selectSection-select'>
          <p className='select-title'>입력한 월세와 임대차 계약서 상의 금액이 상이한가요?</p>
          <div className='select-button'>
            <button
              className={`button ${isAmountDifferent === true ? 'active' : ''}`}
              onClick={() => setIsAmountDifferent(true)}
            >
              예
            </button>
            <button
              className={`button ${isAmountDifferent === false ? 'active' : ''}`}
              onClick={() => setIsAmountDifferent(false)}
            >
              아니오
            </button>
          </div>

          {isAmountDifferent === true && (
            <div className='inputGroup-input'>
              <div className='input-title'>
                <p className='title-text'>계약서 상 월세 금액</p>
              </div>
              <div className={`input-container ${contractRent ? 'has-value' : ''}`}>
                <input
                  type='text'
                  inputMode='numeric'
                  className='input-field'
                  placeholder='숫자만 입력'
                  value={contractRent}
                  onChange={handleContractRentChange}
                />
              </div>
              <p className='input-description'>{formatToKoreanWon(contractRent)}</p>
            </div>
          )}
        </div>

        <div className='selectSection-select'>
          <p className='select-title'>월세 계약이 연장되었나요?</p>
          <div className='select-button'>
            <button
              className={`button ${isContractExtended === true ? 'active' : ''}`}
              onClick={() => setIsContractExtended(true)}
            >
              예
            </button>
            <button
              className={`button ${isContractExtended === false ? 'active' : ''}`}
              onClick={() => setIsContractExtended(false)}
            >
              아니오
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
