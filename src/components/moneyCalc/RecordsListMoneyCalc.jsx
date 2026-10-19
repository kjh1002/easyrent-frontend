import { useEffect, useState } from 'react'

import iconBack from '@img/signUp/iconBack.svg'
import ToastSuccess from '../_common/ToastSuccess'
import RecordsListMoneyCalcSkeleton from './RecordsListMoneyCalcSkeleton'

import { getRecords, deleteRecord } from '../../js/apis/moneyCalc/moneyCalc'

import '../../styles/_common/HeaderSimple.css'
import '../../styles/moneyCalc/RecordsListMoneyCalc.css'
import ErrorState from '../_common/ErrorState'

const formatDate = (iso) => {
  // 'YYYY-MM-DD' → 'YYYY년 M월 D일'
  if (!iso) return ''
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso)
  return m ? `${m[1]}년 ${parseInt(m[2], 10)}월 ${parseInt(m[3], 10)}일` : iso
}

export default function RecordsListMoneyCalc({ onBack }) {
  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [toastTrigger, setToastTrigger] = useState(0)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)
    getRecords()
      .then((data) => {
        if (cancelled) return
        setRecords(data)
      })
      .catch((e) => {
        if (cancelled) return
        setError(e)
      })
      .finally(() => {
        if (cancelled) return
        setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [attempt])

  const handleDelete = async (yearMonth) => {
    const prev = records
    setRecords((curr) => curr.filter((r) => r.yearMonth !== yearMonth))
    try {
      await deleteRecord(yearMonth)
      setToastTrigger((t) => t + 1)
    } catch {
      setRecords(prev)
    }
  }

  return (
    <div className='recordsListMoneyCalc'>
      <header className='headerSimple recordsListMoneyCalc-header'>
        <button className='headerSimple-back' onClick={onBack}>
          <img className='back-image' src={iconBack} alt='뒤로가기' />
        </button>
        <div className='headerSimple-title'>
          <span className='title-text'>전체 기록 모아보기</span>
        </div>
      </header>

      <main className='recordsListMoneyCalc-scroll'>
        {loading && <RecordsListMoneyCalcSkeleton />}
        {!loading && error && <ErrorState onAction={() => setAttempt((n) => n + 1)} />}
        {!loading && !error && records.length === 0 && (
          <p className='records-empty'>저장된 기록이 없어요</p>
        )}

        {!loading && !error && records.length > 0 && (
          <ul className='records-list'>
            {records.map((record) => (
              <li className='records-item' key={record.id ?? record.yearMonth}>
                <div className='item-head'>
                  <span className='item-date'>{formatDate(record.recordedAt)}</span>
                  <button
                    type='button'
                    className='item-delete'
                    onClick={() => handleDelete(record.yearMonth)}
                  >
                    삭제
                  </button>
                </div>
                <div className='item-metrics'>
                  <div className='metrics-row'>
                    <span className='metrics-label'>총 수입</span>
                    <span className='metrics-value'>{record.income.toLocaleString()}원</span>
                  </div>
                  <div className='metrics-row'>
                    <span className='metrics-label'>
                      고정 지출({record.fixedRatio}%)
                    </span>
                    <span className='metrics-value'>{record.fixedAmount.toLocaleString()}원</span>
                  </div>
                  <div className='metrics-row metrics-row--highlight'>
                    <span className='metrics-label'>실제 가용 금액</span>
                    <span className='metrics-value'>{record.available.toLocaleString()}원</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </main>

      <ToastSuccess trigger={toastTrigger} duration={1500} text='내역이 삭제되었습니다' />
    </div>
  )
}
