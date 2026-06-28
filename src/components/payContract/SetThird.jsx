import { useState, useEffect, useRef } from 'react'
import SetLessorName from './3rd/SetLessorName'

import '../../styles/payContract/3rd/SetThird.css'
import SetLessorBank from './3rd/SetLessorBank'

export default function SetThird({ data, onValidChange, onCorporationChange, onDataChange }) {
  const [nameData, setNameData] = useState(data?.nameData || { lessorName: '', depositorName: '', isCorporation: false, isDifferentDepositor: false })
  const [bankData, setBankData] = useState(data?.bankData || { selectedBank: null, accountNumber: '' })

  // data prop이 변경될 때 내부 state 동기화
  const isSyncingFromProp = useRef(false)
  useEffect(() => {
    if (data) {
      isSyncingFromProp.current = true
      if (data.nameData) {
        setNameData(data.nameData)
      }
      if (data.bankData) {
        setBankData(data.bankData)
      }
      setTimeout(() => { isSyncingFromProp.current = false }, 0)
    }
  }, [data])

  useEffect(() => {
    const isNameValid = nameData.lessorName.trim().length >= 2 &&
      (!nameData.isDifferentDepositor || nameData.depositorName.trim().length >= 2)
    const isBankValid = bankData.selectedBank !== null && bankData.accountNumber.length >= 5
    onValidChange?.(isNameValid && isBankValid)
  }, [nameData, bankData, onValidChange])

  useEffect(() => {
    onCorporationChange?.(nameData.isCorporation)
  }, [nameData.isCorporation, onCorporationChange])

  useEffect(() => {
    if (!isSyncingFromProp.current) {
      onDataChange?.({ nameData, bankData })
    }
  }, [nameData, bankData, onDataChange])

  return (
    <div className='payContract-setThird'>
      <div className='setThird-text'>
        <p className='text-title'>집주인 정보를 입력하세요</p>
        <p className='text-description'>집주인의 이름과 계좌번호를 입력해주세요</p>
      </div>
      <div className='setThird-content'>
        <SetLessorName data={nameData} onDataChange={setNameData} />
        <SetLessorBank data={bankData} onDataChange={setBankData} />
      </div>
    </div>
  )
}
