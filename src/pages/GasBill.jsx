import React, { useCallback, useEffect, useState } from 'react'
import HeaderSimpleGasBill from '../components/gasBill/HeaderSimpleGasBill'
import BannerGasBill from '../components/gasBill/BannerGasBill'
import GraphGasBill from '../components/gasBill/GraphGasBill'
import HistoryGasBill from '../components/gasBill/HistoryGasBill'
import TipGasBill from '../components/gasBill/TipGasBill'
import GasBillSkeleton from '../components/gasBill/GasBillSkeleton'
import ToastSuccess from '../components/_common/ToastSuccess'
import HeaderSimple from '../components/_common/HeaderSimple'
import IntroGasBillAdd from '../components/gasBillAdd/IntroGasBillAdd'
import ContentGasBillAdd from '../components/gasBillAdd/ContentGasBillAdd'
import FooterGasBillAdd from '../components/gasBillAdd/FooterGasBillAdd'

import {
  getGasBillRecords,
  getLatestGasBillRecord,
  saveGasBillRecord,
} from '../js/apis/gasBill/gasBill'

import '../styles/gasBill/GasBill.css'
import '../styles/gasBillAdd/GasBillAdd.css'

// 단일 페이지 분기 상태머신 (MoneyCalc 와 동일한 방식)
// null(판정 중) → INTRO / INPUT / REPORT. 라우트 이동 없이 step 하나로 화면 전환해
// "판정 끝나기 전 이전 화면이 잠깐 깜빡이는" 문제를 구조적으로 제거한다.
const STEP = {
  INTRO: 'intro',
  INPUT: 'input',
  REPORT: 'report',
}

// '2026-04' 형식으로 (오늘 - N개월) 변환
const monthKey = (offset) => {
  const d = new Date()
  d.setDate(1)
  d.setMonth(d.getMonth() - offset)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
}

const parseAmount = (v) => parseInt(String(v || '').replace(/,/g, ''), 10) || 0

export default function GasBill() {
  const [step, setStep] = useState(null) // null = 초기 분기 판정 중
  const [latest, setLatest] = useState(null)
  const [records, setRecords] = useState([])
  const [toastTrigger, setToastTrigger] = useState(0)
  const [currentMonthNum, setCurrentMonthNum] = useState(0)
  // 입력 완료로 리포트에 들어온 경우에만 섹션 등장 애니메이션 (초기 로딩은 스켈레톤 → 바로 표시)
  const [animateReport, setAnimateReport] = useState(false)

  // 입력 폼 상태
  const [isValid, setIsValid] = useState(false)
  const [bills, setBills] = useState([]) // [{ month, value }, ...]

  // 리포트 데이터 로드. 기록이 없으면 false 반환(→ INTRO 로 분기).
  const loadReport = useCallback(async () => {
    const latestData = await getLatestGasBillRecord().catch((e) => {
      if (e?.response?.status === 404) return null
      throw e
    })
    if (!latestData) return false

    const recordsData = await getGasBillRecords().catch(() => [])
    setLatest(latestData)
    setRecords(recordsData)

    const now = new Date()
    const yyyymm = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
    const hasCurrentMonth = recordsData.some(
      (r) => r.month1 === yyyymm || r.month2 === yyyymm || r.month3 === yyyymm,
    )
    if (!hasCurrentMonth) {
      setCurrentMonthNum(now.getMonth() + 1)
      setToastTrigger((prev) => prev + 1)
    }
    return true
  }, [])

  // 최초 진입 분기: 기록 있으면 REPORT, 없으면(신규 유저) INTRO
  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const hasRecord = await loadReport()
        if (cancelled) return
        setStep(hasRecord ? STEP.REPORT : STEP.INTRO)
      } catch {
        if (!cancelled) setStep(STEP.INTRO)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [loadReport])

  // 리포트의 "추가" 버튼 → 인트로 없이 바로 입력 스텝 (기존 skipIntro 와 동일 의미)
  const handleAdd = () => {
    setBills([])
    setIsValid(false)
    setStep(STEP.INPUT)
  }

  const handleSubmit = async () => {
    // bills 는 ContentGasBillAdd 기준 i=0(2개월 전) ~ i=2(현재 월).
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

  // 저장 성공 → 리포트 데이터 다시 불러오고 REPORT 스텝으로 (페이지 이동 없음)
  const handleSubmitSuccess = async () => {
    const hasRecord = await loadReport()
    if (!hasRecord) throw new Error('예측 결과를 불러오지 못했습니다.')
    setAnimateReport(true)
    setStep(STEP.REPORT)
  }

  // 분기 판정 전(step === null)엔 리포트 구조 그대로의 스켈레톤 — 이전 화면 깜빡임 방지
  if (step === null) return <GasBillSkeleton />

  if (step === STEP.INTRO) {
    return <IntroGasBillAdd onComplete={() => setStep(STEP.INPUT)} />
  }

  if (step === STEP.INPUT) {
    return (
      <div className='gasBillAdd'>
        <HeaderSimple title={'가스비예측'} url={'/'} />
        <ContentGasBillAdd onValidChange={setIsValid} onDataChange={setBills} />
        <FooterGasBillAdd
          isValid={isValid}
          onSubmit={handleSubmit}
          onLoadingComplete={handleSubmitSuccess}
        />
      </div>
    )
  }

  return (
    <div className={`gasBill${animateReport ? ' gasBill--enter' : ''}`}>
      <ToastSuccess trigger={toastTrigger} text={`${currentMonthNum}월 가스비를 입력해주세요`} />
      <HeaderSimpleGasBill title={'가스비 예측'} onAdd={handleAdd} />
      <div className='gasBill-content'>
        <BannerGasBill latest={latest} />
        <GraphGasBill latest={latest} />
        <HistoryGasBill records={records} />
        <TipGasBill tips={latest?.tips} />
      </div>
    </div>
  )
}
