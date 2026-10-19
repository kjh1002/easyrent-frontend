import { useEffect, useState } from 'react'
import brand from '@brand'

import iconBack from '@img/signUp/iconBack.svg'
import iconRefresh from '@img/moneyCalc/iconRefresh.svg'
import iconThumbsUp from '@img/moneyCalc/iconThumbsUp.svg'
import iconArrowRight from '@img/moneyCalc/iconArrowRight.svg'
import reportBannerBg from '@img/moneyCalc/reportBannerBg.svg'

import MoneyFlowChart from './MoneyFlowChart'
import { getRecords } from '../../js/apis/moneyCalc/moneyCalc'

import '../../styles/_common/HeaderSimple.css'
import '../../styles/moneyCalc/ReportMoneyCalc.css'
import ErrorState from '../_common/ErrorState'

const toneClass = (status) => {
  if (status === '안정적') return 'chip--success'
  if (status === '보통') return 'chip--warning'
  return 'chip--danger'
}

// 배너 배지의 톤 매핑 (파랑/노랑/빨강)
const badgeToneClass = (status) => {
  if (status === '안정적') return 'banner-badge--info'
  if (status === '보통') return 'banner-badge--warning'
  return 'banner-badge--danger'
}

export default function ReportMoneyCalc({ data, animateEntry = false, onBack, onEdit, onReset, onViewRecords, onViewSavings }) {
  // null = 불러오는 중, [] = 기록 없음
  const [monthlyFlow, setMonthlyFlow] = useState(null)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      let flow = []
      try {
        const records = await getRecords()
        flow = records.map((r) => ({ yearMonth: r.yearMonth, available: r.available }))
      } catch (error) {
        if (import.meta.env.DEV) console.debug('[ReportMoneyCalc] 월별 기록 조회 실패:', error)
      }
      if (!cancelled) setMonthlyFlow(flow)
    })()
    return () => {
      cancelled = true
    }
  }, [])

  if (!data) {
    return (
      <div className='moneyCalcReport'>
        <header className='headerSimple'>
          <button className='headerSimple-back' onClick={onBack}>
            <img className='back-image' src={iconBack} alt='뒤로가기' />
          </button>
          <div className='headerSimple-title'>
            <span className='title-text'>내 돈 관리 리포트</span>
          </div>
        </header>
        <main className='moneyCalcReport-scroll'>
          <ErrorState />
        </main>
      </div>
    )
  }

  return (
    <div className={`moneyCalcReport${animateEntry ? ' moneyCalcReport--enter' : ''}`}>
      <header className='headerSimple'>
        <button className='headerSimple-back' onClick={onBack}>
          <img className='back-image' src={iconBack} alt='뒤로가기' />
        </button>
        <div className='headerSimple-title'>
          <span className='title-text'>내 돈 관리 리포트</span>
        </div>
        <button className='headerSimple-refresh' onClick={onReset}>
          <img className='refresh-image' src={iconRefresh} alt='초기화' />
        </button>
      </header>

      <main className='moneyCalcReport-scroll'>
        {/* 상단 배너 */}
        <section className='moneyCalcReport-banner'>
          <img className='banner-bg' src={reportBannerBg} alt='' />
          <div className='banner-content'>
            <div className={`banner-badge ${badgeToneClass(data.fixedStatus)}`}>
              <img className='badge-icon' src={iconThumbsUp} alt='' />
              <span className='badge-text'>
                {data.fixedStatusHeadline || `${data.fixedStatus} 자금 흐름이에요`}
              </span>
            </div>
            <p className='banner-headline'>
              {data.monthLabel}, 남은 돈은{'\n'}
              <strong>{data.remaining.toLocaleString()}원</strong> 이에요
            </p>
          </div>
        </section>

        {/* 메트릭 카드 그리드 */}
        <section className='moneyCalcReport-grid'>
          <div className='grid-row'>
            <div className='card card--simple'>
              <p className='card-title'>고정 지출 비용</p>
              <div className='card-fixed'>
                <span className='fixed-value'>{data.fixedRatio}%</span>
                <span className='fixed-divider'>/ 100%</span>
              </div>
              <span className={`chip ${toneClass(data.fixedStatus)}`}>{data.fixedStatus}</span>
            </div>

            <div className='card card--simple'>
              <p className='card-title'>가장 큰 지출은</p>
              <p className='card-value'>{data.topExpenseAmount.toLocaleString()}원</p>
              <span className='chip chip--warning'>{data.topExpenseCategory}</span>
            </div>
          </div>

          <div className='grid-row'>
            <div className='card card--chart'>
              <p className='card-title'>여유 자금 흐름</p>
              <MoneyFlowChart
                records={monthlyFlow ?? []}
                currentYearMonth={data.yearMonth}
                loading={monthlyFlow === null}
              />
            </div>

            <div className='card card--list'>
              <p className='card-title'>지출 비용</p>
              <ul className='list-breakdown'>
                {data.breakdown.slice(0, 3).map((it) => (
                  <li
                    key={it.key}
                    className={`breakdown-item breakdown-${it.tone || 'default'}`}
                  >
                    <span>{it.label}</span>
                    <span>{it.percent}%</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className='grid-row'>
            <div className='card card--savings'>
              <p className='card-title'>1년 뒤 모이는 돈</p>
              <p className='card-sub'>이대로 매달 모으면?</p>
              <p className='card-highlight'>최대 {data.yearlySavings.toLocaleString()}원</p>
              <button type='button' className='chip chip--primary chip--button' onClick={onViewSavings}>
                적금 찾기
              </button>
            </div>

            <div className='card card--daily'>
              <p className='card-title'>하루 권장 예산</p>
              <p className='card-sub'>한 달 30일 기준</p>
              <p className='card-value'>{data.dailyBudget.toLocaleString()}원</p>
              <p className='card-sub'>씩 쓸 수 있어요!</p>
            </div>
          </div>

          <button type='button' className='card card--record' onClick={onViewRecords}>
            <span className='record-text'>전체 기록 모아보기</span>
            <img className='record-arrow' src={iconArrowRight} alt='' />
          </button>
        </section>

        {/* 인사이트 영역 */}
        <section className='moneyCalcReport-insight'>
          <h2 className='insight-title'>{brand.shortName} 스마트 인사이트</h2>
          <div className='insight-card'>
            <p>{data.comment}</p>
          </div>
          <p className='insight-tip'>
            남은 {data.remaining.toLocaleString()}원을 파킹통장이나 단기 적금에 넣어두면 어떨까요?
          </p>
        </section>
      </main>

      <div className='moneyCalcReport-footer'>
        <button type='button' className='footer-button' onClick={onEdit}>
          월급 및 고정지출 수정하기
        </button>
      </div>
    </div>
  )
}
