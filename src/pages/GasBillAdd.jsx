import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import '../styles/gasBillAdd/GasBillAdd.css'
import IntroGasBillAdd from '../components/gasBillAdd/IntroGasBillAdd'
import HeaderSimple from '../components/_common/HeaderSimple'
import ContentGasBillAdd from '../components/gasBillAdd/ContentGasBillAdd'
import FooterGasBillAdd from '../components/gasBillAdd/FooterGasBillAdd'
import { getGasBillRecords, saveGasBillRecord } from '../js/apis/gasBill/gasBill'

// '2026-04' 형식으로 (오늘 - N개월) 변환
const monthKey = (offset) => {
  const d = new Date()
  d.setMonth(d.getMonth() - offset)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
}

const parseAmount = (v) => parseInt(String(v || '').replace(/,/g, ''), 10) || 0

export default function GasBillAdd() {
  const location = useLocation()
  const navigate = useNavigate()
  const skipIntro = location.state?.skipIntro === true
  // 인트로 노출 여부를 비동기 데이터 확인 후 결정. 그 전엔 null 로 두고 빈 렌더 → 깜빡임 방지.
  const [showIntro, setShowIntro] = useState(skipIntro ? false : null)
  const [isValid, setIsValid] = useState(false)
  const [bills, setBills] = useState([]) // [{ month: number(1-12), value: '12,000' }, ...]

  // 입력한 데이터가 한 건이라도 있으면 인트로 패스 (이미 본 사용자라고 가정)
  useEffect(() => {
    if (showIntro === false) return
    let cancelled = false
    getGasBillRecords()
      .then((records) => {
        if (cancelled) return
        setShowIntro(!(records && records.length > 0))
      })
      .catch(() => {
        if (!cancelled) setShowIntro(true)
      })
    return () => {
      cancelled = true
    }
  }, [])

  // 데이터 확인이 끝나기 전(showIntro === null)엔 빈 화면 유지 — 인트로 깜빡임 방지
  if (showIntro === null) return null
  const handleSubmit = async () => {
    // bills 는 ContentGasBillAdd 기준 i=0(2개월 전) ~ i=2(현재 월). 5월이면 [3월, 4월, 5월]
    // 예측 대상은 backend 에서 month3 + 1 로 계산 (5월 입력 → 6월 예측)
    if (bills.length < 3) throw new Error('입력 부족')
    const body = {
      month1: monthKey(2),
      amount1: parseAmount(bills[0]?.value),
      month2: monthKey(1),
      amount2: parseAmount(bills[1]?.value),
      month3: monthKey(0),
      amount3: parseAmount(bills[2]?.value),
    }
    await saveGasBillRecord(body)
  }

  const handleSubmitSuccess = () => {
    navigate('/gasbill')
  }

  return (
    <>
      {showIntro ? (
        <IntroGasBillAdd onComplete={() => setShowIntro(false)} />
      ) : (
        <div className='gasBillAdd'>
          <HeaderSimple title={'가스비예측'} url={'/'} />
          <ContentGasBillAdd onValidChange={setIsValid} onDataChange={setBills} />
          <FooterGasBillAdd
            isValid={isValid}
            onSubmit={handleSubmit}
            onLoadingComplete={handleSubmitSuccess}
          />
        </div>
      )}
    </>
  )
}
