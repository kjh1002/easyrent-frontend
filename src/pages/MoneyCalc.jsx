import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import IntroMoneyCalc from '../components/moneyCalc/IntroMoneyCalc'
import SalaryMoneyCalc from '../components/moneyCalc/SalaryMoneyCalc'
import MainMoneyCalc from '../components/moneyCalc/MainMoneyCalc'
import ReportMoneyCalc from '../components/moneyCalc/ReportMoneyCalc'
import ReportMoneyCalcSkeleton from '../components/moneyCalc/ReportMoneyCalcSkeleton'
import RecordsListMoneyCalc from '../components/moneyCalc/RecordsListMoneyCalc'
import SavingsListMoneyCalc from '../components/moneyCalc/SavingsListMoneyCalc'
import { getRecord, getRecords } from '../js/apis/moneyCalc/moneyCalc'

const STEP = {
  INTRO: 'intro',
  SALARY: 'salary',
  MAIN: 'main',
  REPORT: 'report',
  RECORDS: 'records',
  SAVINGS: 'savings',
}

const currentYearMonth = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
}

export default function MoneyCalc() {
  const navigate = useNavigate()
  const [step, setStep] = useState(null) // null = 초기 분기 판정 중
  const [salary, setSalary] = useState(0)
  const [reportData, setReportData] = useState(null)
  // 저장으로 리포트에 들어온 경우에만 페이드 인 (초기 로딩·서브 화면 복귀는 바로 표시)
  const [animateReport, setAnimateReport] = useState(false)

  // 진입 시 사용자 상태 기반 분기:
  // - 기록 없음 → INTRO
  // - 가장 최근 기록의 월이 현재 월과 동일 → REPORT 로 바로 진입 (최신 입력 그대로 보여줌)
  // - 다른 월 → 새 달이라 새로 입력해야 하므로 SALARY 부터 시작 (인트로는 패스)
  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const records = await getRecords()
        if (cancelled) return
        if (!records || records.length === 0) {
          setStep(STEP.INTRO)
          return
        }
        const latest = records[0] // backend: 최신월 순
        if (latest.yearMonth === currentYearMonth()) {
          const detail = await getRecord(latest.yearMonth)
          if (cancelled) return
          setSalary(detail.salary ?? 0)
          setReportData(detail)
          setStep(STEP.REPORT)
        } else {
          setStep(STEP.SALARY)
        }
      } catch {
        if (!cancelled) setStep(STEP.INTRO)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  const handleIntroComplete = () => setStep(STEP.SALARY)

  const handleSalaryNext = (amount) => {
    setSalary(amount)
    setStep(STEP.MAIN)
  }

  const handleBackToSalary = () => setStep(STEP.SALARY)

  const handleSave = (data) => {
    setReportData(data)
    setAnimateReport(true)
    setStep(STEP.REPORT)
  }

  const handleDelete = () => {
    setSalary(0)
    navigate('/')
  }

  const handleReportBack = () => navigate('/')
  const handleReportEdit = () => setStep(STEP.MAIN)
  const handleReportReset = () => {
    // "초기화" — 처음부터 다시 시작이라 이전 입력값(reportData) 제거
    setReportData(null)
    setSalary(0)
    setStep(STEP.SALARY)
  }
  const handleViewRecords = () => setStep(STEP.RECORDS)
  const handleViewSavings = () => setStep(STEP.SAVINGS)
  const handleSubpageBack = () => {
    setAnimateReport(false)
    setStep(STEP.REPORT)
  }

  if (step === null) return <ReportMoneyCalcSkeleton /> // 분기 판정 전: 리포트 구조 그대로의 스켈레톤

  if (step === STEP.INTRO) {
    return <IntroMoneyCalc onComplete={handleIntroComplete} />
  }
  if (step === STEP.SALARY) {
    return <SalaryMoneyCalc onNext={handleSalaryNext} />
  }
  if (step === STEP.MAIN) {
    return (
      <MainMoneyCalc
        salary={salary}
        initialValues={reportData}
        onBack={handleBackToSalary}
        onSave={handleSave}
        onDelete={handleDelete}
      />
    )
  }
  if (step === STEP.RECORDS) {
    return <RecordsListMoneyCalc onBack={handleSubpageBack} />
  }
  if (step === STEP.SAVINGS) {
    return (
      <SavingsListMoneyCalc
        availableMonthly={reportData?.remaining ?? 0}
        onBack={handleSubpageBack}
      />
    )
  }
  return (
    <ReportMoneyCalc
      data={reportData}
      animateEntry={animateReport}
      onBack={handleReportBack}
      onEdit={handleReportEdit}
      onReset={handleReportReset}
      onViewRecords={handleViewRecords}
      onViewSavings={handleViewSavings}
    />
  )
}
