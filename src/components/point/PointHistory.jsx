import { useState, useEffect } from 'react'

import { getPointHistory } from '../../js/apis/user/point'

import pointIcon from '@img/benefit/pointIcon.svg'
import PointHistorySkeleton from './PointHistorySkeleton'

import '../../styles/point/PointHistory.css'

export default function PointHistory({ filter = 'all' }) {
  // null = 불러오는 중, [] = 내역 없음
  const [history, setHistory] = useState(null)

  useEffect(() => {
    let cancelled = false
    const fetchHistory = async () => {
      let data = []
      try {
        data = await getPointHistory()
      } catch (error) {
        if (import.meta.env.DEV) console.debug('[PointHistory] 포인트 내역 조회 실패:', error)
      }
      if (cancelled) return
      setHistory(data)
    }
    fetchHistory()
    return () => { cancelled = true }
  }, [])

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일`
  }

  const formatAmount = (type, amount) => {
    if (type === 'earn') return `+${amount.toLocaleString()}p`
    return `-${amount.toLocaleString()}p`
  }

  if (history === null) return <PointHistorySkeleton />

  const filteredHistory = history.filter((item) => {
    if (filter === 'all') return true
    if (filter === 'earn') return item.type === 'earn'
    if (filter === 'use') return item.type === 'use' || item.type === 'expire'
    return true
  })

  return (
    <div className='point-history'>
      {filteredHistory.length === 0 ? (
        <div className='history-empty'>
          <div className='empty-content'>
            <img src={pointIcon} alt="" className='content-icon' />
            <div className='content-text'>
              <p className='text-title'>포인트 내역이 없습니다</p>
              <p className='text-description'>첫 결제를 완료하고 포인트를 받아보세요</p>
            </div>
          </div>
        </div>
      ) : (
        <div className='history-historyList'>
          {filteredHistory.map((item) => (
            <div
              key={item.id}
              className={`historyList-content ${item.type !== 'earn' ? 'use' : ''}`}
            >
              <div className='content-text'>
                <p className='text-title'>{item.description}</p>
                <p className='text-description'>{formatDate(item.createdAt)}</p>
              </div>
              <p className='content-value'>{formatAmount(item.type, item.amount)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
