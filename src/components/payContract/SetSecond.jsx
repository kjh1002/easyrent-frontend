import { useState, useEffect, useRef } from 'react'

import SetDate from './2nd/SetDate'
import SetAddress from './2nd/SetAddress'
import ModalPayGuide from './2nd/ModalPayGuide'

import '../../styles/payContract/2nd/SetSecond.css'

export default function SetSecond({ data, onValidChange, onDataChange }) {
  const [dateSelection, setDateSelection] = useState(data?.dateSelection || { autoDay: null, manualDate: null })
  const [addressSelection, setAddressSelection] = useState(data?.addressSelection || { address: null, alias: null })
  const [showPayGuide, setShowPayGuide] = useState(true)

  // data prop 동기화: 우리가 보낸 객체가 그대로 돌아온 echo는 생략, 외부 로드(draft/수정 모드)만 반영
  const lastEmittedDataRef = useRef(null)
  useEffect(() => {
    if (data && data !== lastEmittedDataRef.current) {
      if (data.dateSelection) {
        setDateSelection(data.dateSelection)
      }
      if (data.addressSelection) {
        setAddressSelection(data.addressSelection)
      }
    }
  }, [data])

  useEffect(() => {
    const isDateValid = dateSelection.autoDay !== null || dateSelection.manualDate !== null
    const isAddressValid = addressSelection.address !== null && addressSelection.alias !== null
    onValidChange?.(isDateValid && isAddressValid)
  }, [dateSelection, addressSelection, onValidChange])

  useEffect(() => {
    const payload = { dateSelection, addressSelection }
    lastEmittedDataRef.current = payload
    onDataChange?.(payload)
  }, [dateSelection, addressSelection, onDataChange])

  return (
    <>
      <div className='payContract-setSecond'>
        <div className='setSecond-text'>
          <p className='text-title'>월세 납부일 주소지를 입력하세요</p>
          <p className='text-description'>월세 납부일과 월세 납부 주소를 입력해주세요</p>
        </div>
        <SetDate data={dateSelection} onSelectionChange={setDateSelection} onInfoClick={() => setShowPayGuide(true)} />
        <SetAddress data={addressSelection} onSelectionChange={setAddressSelection} />
      </div>
      {showPayGuide && <ModalPayGuide onClose={() => setShowPayGuide(false)} />}
    </>
  )
}
