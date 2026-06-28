import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import HeaderSimpleGasBill from '../components/gasBill/HeaderSimpleGasBill'
import BannerGasBill from '../components/gasBill/BannerGasBill'
import GraphGasBill from '../components/gasBill/GraphGasBill'
import HistoryGasBill from '../components/gasBill/HistoryGasBill'
import TipGasBill from '../components/gasBill/TipGasBill'
import ToastSuccess from '../components/_common/ToastSuccess'

import iconPlus from '@img/gasBill/iconPlusBlack.svg'

import {
  getGasBillRecords,
  getLatestGasBillRecord,
} from '../js/apis/gasBill/gasBill'

import '../styles/gasBill/GasBill.css'

export default function GasBill() {
  const navigate = useNavigate()
  const [latest, setLatest] = useState(null)
  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(true)
  const [toastTrigger, setToastTrigger] = useState(0)
  const [currentMonthNum, setCurrentMonthNum] = useState(0)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const latestData = await getLatestGasBillRecord().catch((e) => {
          if (e?.response?.status === 404) return null
          throw e
        })
        if (cancelled) return

        // 기록이 한 건이라도 있으면 리포트(메인) 표시. 없으면 입력 페이지로 자동 이동
        // 신규 유저(기록 0건)는 온보딩을 봐야 하므로 skipIntro 를 넘기지 않는다
        if (!latestData) {
          navigate('/gasbill/add', { replace: true })
          return
        }

        const recordsData = await getGasBillRecords().catch(() => [])
        if (cancelled) return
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
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [navigate])

  // 분기 판정 중에는 깜빡임 방지로 빈 렌더
  if (loading) return null

  return (
    <div className='gasBill'>
      <ToastSuccess trigger={toastTrigger} text={`${currentMonthNum}월 가스비를 입력해주세요`} />
      <HeaderSimpleGasBill title={'가스비 예측'} />
      <div className='gasBill-content'>
        <BannerGasBill latest={latest} loading={loading} />
        <GraphGasBill latest={latest} />
        <HistoryGasBill records={records} />
        <TipGasBill tips={latest?.tips} />
      </div>
    </div>
  )
}
