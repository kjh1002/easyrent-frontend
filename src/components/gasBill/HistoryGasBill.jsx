import React, { useState } from 'react'

import '../../styles/gasBill/HistoryGasBill.css'

const INITIAL_VISIBLE = 3

const formatDate = (iso) => {
  // 'YYYY-MM-DDTHH:mm:ss' → 'YYYY.MM.DD'
  if (!iso) return ''
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso)
  return m ? `${m[1]}.${m[2]}.${m[3]}` : iso
}

const formatMonthLabel = (yyyymm) => {
  if (!yyyymm) return ''
  const m = /-(\d{2})$/.exec(yyyymm)
  return m ? `${parseInt(m[1], 10)}월` : yyyymm
}

const formatToManwon = (amount) => {
  if (!amount) return '0'
  if (amount >= 10000) {
    const man = Math.round((amount / 10000) * 10) / 10
    return `${man}만`
  }
  return amount.toLocaleString()
}

export default function HistoryGasBill({ records = [] }) {
  const [expanded, setExpanded] = useState(false)
  const visible = expanded ? records : records.slice(0, INITIAL_VISIBLE)
  const hiddenCount = records.length - INITIAL_VISIBLE

  return (
    <div className='gasBill-history'>
      <div className='history-header'>
        <p className='header-title'>예측 기록</p>
        <p className='header-count'>총 {records.length}건</p>
      </div>
      {records.length === 0 ? (
        <p className='history-empty'>아직 기록이 없어요.</p>
      ) : (
        <div className='history-list'>
          {visible.map((item) => (
            <div className='list-card' key={item.id}>
              <p className='card-date'>{formatDate(item.recordedAt)}</p>
              <div className='card-content'>
                <div className='content-months'>
                  <div className='months-item'>
                    <p className='item-label'>{formatMonthLabel(item.month1)}</p>
                    <p className='item-value'>{formatToManwon(item.amount1)}</p>
                  </div>
                  <div className='months-item'>
                    <p className='item-label'>{formatMonthLabel(item.month2)}</p>
                    <p className='item-value'>{formatToManwon(item.amount2)}</p>
                  </div>
                  <div className='months-item'>
                    <p className='item-label'>{formatMonthLabel(item.month3)}</p>
                    <p className='item-value'>{formatToManwon(item.amount3)}</p>
                  </div>
                </div>
                <div className='content-predict'>
                  <p className='predict-label'>다음 달 예측</p>
                  <p className='predict-value'>{item.predictedAmount.toLocaleString()}원</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      {hiddenCount > 0 && (
        <button
          type='button'
          className='history-toggle'
          onClick={() => setExpanded((v) => !v)}
        >
          {expanded ? '접기' : `${hiddenCount}건 더 보기`}
        </button>
      )}
    </div>
  )
}
