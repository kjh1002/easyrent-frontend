import { useState, useEffect, useRef } from 'react'

import SetDate from './2nd/SetDate'
import SetAddress from './2nd/SetAddress'
import ModalPayGuide from './2nd/ModalPayGuide'

import '../../styles/payContract/2nd/SetSecond.css'

export default function SetSecond({ data, onValidChange, onDataChange }) {
  const [dateSelection, setDateSelection] = useState(data?.dateSelection || { autoDay: null, manualDate: null })
  const [addressSelection, setAddressSelection] = useState(data?.addressSelection || { address: null, alias: null })
  const [showPayGuide, setShowPayGuide] = useState(true)

  // data prop이 변경될 때 내부 state 동기화
  const isSyncingFromProp = useRef(false)
  useEffect(() => {
    if (data) {
      isSyncingFromProp.current = true
      if (data.dateSelection) {
        setDateSelection(data.dateSelection)
      }
      if (data.addressSelection) {
        setAddressSelection(data.addressSelection)
      }
      setTimeout(() => { isSyncingFromProp.current = false }, 0)
    }
  }, [data])

  useEffect(() => {
    const isDateValid = dateSelection.autoDay !== null || dateSelection.manualDate !== null
    const isAddressValid = addressSelection.address !== null && addressSelection.alias !== null
    onValidChange?.(isDateValid && isAddressValid)
  }, [dateSelection, addressSelection, onValidChange])

  useEffect(() => {
    if (!isSyncingFromProp.current) {
      onDataChange?.({ dateSelection, addressSelection })
    }
  }, [dateSelection, addressSelection, onDataChange])

  return (
    <>
      <div className='payContract-setSecond'>
        <div className='setSecond-text'>
          <p className='text-title'>월세 납부일 주소지를 입력하세요</p>
          <p className='text-description'>월세 납부일과 월세 납부 주소를 입력해주세요</p>
        </div>
        <SetDate data={dateSelection} onSelectionChange={setDateSelection} />
        <SetAddress data={addressSelection} onSelectionChange={setAddressSelection} />
      </div>
      {showPayGuide && <ModalPayGuide onClose={() => setShowPayGuide(false)} />}
    </>
  )
}
