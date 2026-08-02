import { useState, useEffect, useRef } from 'react'
import SetLessorName from './3rd/SetLessorName'

import '../../styles/payContract/3rd/SetThird.css'
import SetLessorBank from './3rd/SetLessorBank'

export default function SetThird({ data, onValidChange, onCorporationChange, onDataChange }) {
  const [nameData, setNameData] = useState(data?.nameData || { lessorName: '', depositorName: '', isCorporation: false, isDifferentDepositor: false })
  const [bankData, setBankData] = useState(data?.bankData || { selectedBank: null, accountNumber: '' })

  // data prop 동기화: 우리가 보낸 객체가 그대로 돌아온 echo는 생략, 외부 로드(draft/수정 모드)만 반영
  const lastEmittedDataRef = useRef(null)
  useEffect(() => {
    if (data && data !== lastEmittedDataRef.current) {
      if (data.nameData) {
        setNameData(data.nameData)
      }
      if (data.bankData) {
        setBankData(data.bankData)
      }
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
    const payload = { nameData, bankData }
    lastEmittedDataRef.current = payload
    onDataChange?.(payload)
  }, [nameData, bankData, onDataChange])

  return (
    <div className='payContract-setThird'>
      <div className='setThird-text'>
        <p className='text-title'>임대인 정보를 입력하세요</p>
        <p className='text-description'>임대인의 이름과 계좌번호를 입력해주세요</p>
      </div>
      <div className='setThird-content'>
        <SetLessorName data={nameData} onDataChange={setNameData} />
        <SetLessorBank data={bankData} onDataChange={setBankData} />
      </div>
    </div>
  )
}
