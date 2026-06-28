import { useState } from 'react'

import '../../../styles/payContract/3rd/SetLessorBank.css'

import { BANKS_BY_ID } from './banks'
import ModalBank from './ModalBank'

export default function SetLessorBank({ data, onDataChange }) {
  const [showModal, setShowModal] = useState(false)
  const [selectedBank, setSelectedBank] = useState(data?.selectedBank || null)
  const [accountNumber, setAccountNumber] = useState(data?.accountNumber || '')

  const handleBankSelect = (bank) => {
    setSelectedBank(bank)
    onDataChange?.({ selectedBank: bank, accountNumber })
  }

  const handleAccountNumberChange = (e) => {
    const value = e.target.value.replace(/[^0-9]/g, '')
    setAccountNumber(value)
    onDataChange?.({ selectedBank, accountNumber: value })
  }

  return (
    <div className='setThird-setLessorBank'>
      <div className='setLessorBank-select'>
        <p className='select-text'>집주인 은행</p>
        <button className={`select-button${selectedBank ? ' select' : ''}`} onClick={() => setShowModal(true)}>
          {selectedBank ? (
            <img className='button-image' src={BANKS_BY_ID[selectedBank].banner} alt={selectedBank} />
          ) : (
            <p className='button-text'>은행 선택</p>
          )}
        </button>
      </div>
      {selectedBank && (
        <div className='setLessorBank-input'>
          <div className='input-title'>
            <p className='title-text'>집주인 계좌 번호</p>
          </div>
          <div className={`input-container${accountNumber ? ' has-value' : ''}`}>
            <input
              type='text'
              inputMode='numeric'
              className='input-field'
              placeholder='숫자만 입력'
              value={accountNumber}
              onChange={handleAccountNumberChange}/>
          </div>
        </div>
      )}
      {showModal && (
        <ModalBank
          onClose={() => setShowModal(false)}
          onSelect={handleBankSelect}
        />
      )}
    </div>
  )
}
