import AppImage from '../_common/AppImage.jsx'
import Skeleton, { SkeletonGroup } from '../_common/Skeleton'
import brand from '@brand'

import iconBack from '@img/signUp/iconBack.svg'
import iconRefresh from '@img/moneyCalc/iconRefresh.svg'
import iconThumbsUp from '@img/moneyCalc/iconThumbsUp.svg'
import iconArrowRight from '@img/moneyCalc/iconArrowRight.svg'
import reportBannerBg from '@img/moneyCalc/reportBannerBg.svg'

import MoneyFlowChart from './MoneyFlowChart'

import '../../styles/_common/HeaderSimple.css'
import '../../styles/moneyCalc/ReportMoneyCalc.css'

const BREAKDOWN_ROWS = 3

/**
 * 내 돈 관리 리포트 로딩 스켈레톤.
 * 헤더·배너 배경·카드 제목/부제·"/ 100%"·"적금 찾기"·"전체 기록 모아보기"·인사이트 제목·푸터 버튼은 실제 그대로,
 * 배지 문구·헤드라인·비율/금액/칩·차트·지출 항목·인사이트 문장만 블록.
 */
export default function ReportMoneyCalcSkeleton() {
  return (
    <SkeletonGroup className='moneyCalcReport moneyCalcReport-skeleton' label='리포트를 불러오는 중'>
      <header className='headerSimple'>
        <span className='headerSimple-back' aria-hidden='true'>
          <AppImage className='back-image' src={iconBack} alt='' />
        </span>
        <div className='headerSimple-title'>
          <span className='title-text'>내 돈 관리 리포트</span>
        </div>
        <span className='headerSimple-refresh' aria-hidden='true'>
          <AppImage className='refresh-image' src={iconRefresh} alt='' />
        </span>
      </header>

      <main className='moneyCalcReport-scroll'>
        {/* 상단 배너 */}
        <section className='moneyCalcReport-banner'>
          <AppImage className='banner-bg' src={reportBannerBg} alt='' />
          <div className='banner-content'>
            <div className='banner-badge banner-badge--info'>
              <AppImage className='badge-icon' src={iconThumbsUp} alt='' />
              <Skeleton variant='text' className='on-primary skeleton-badge' />
            </div>
            <div className='banner-headline'>
              <Skeleton variant='text' className='skeleton-headline' />
              <Skeleton variant='text' className='skeleton-headlineAmount' />
            </div>
          </div>
        </section>

        {/* 메트릭 카드 그리드 */}
        <section className='moneyCalcReport-grid'>
          <div className='grid-row'>
            <div className='card card--simple'>
              <p className='card-title'>고정 지출 비용</p>
              <div className='card-fixed'>
                <Skeleton variant='text' className='skeleton-fixedValue' />
                <span className='fixed-divider'>/ 100%</span>
              </div>
              <Skeleton variant='rect' className='skeleton-chip' />
            </div>

            <div className='card card--simple'>
              <p className='card-title'>가장 큰 지출은</p>
              <Skeleton variant='text' className='skeleton-cardValue' />
              <Skeleton variant='rect' className='skeleton-chip' />
            </div>
          </div>

          <div className='grid-row'>
            <div className='card card--chart'>
              <p className='card-title'>여유 자금 흐름</p>
              <MoneyFlowChart loading />
            </div>

            <div className='card card--list'>
              <p className='card-title'>지출 비용</p>
              <ul className='list-breakdown'>
                {Array.from({ length: BREAKDOWN_ROWS }, (_, index) => (
                  <li key={index} className='breakdown-item breakdown-default'>
                    <Skeleton variant='text' className='skeleton-breakdownLabel' />
                    <Skeleton variant='text' className='skeleton-breakdownValue' />
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className='grid-row'>
            <div className='card card--savings'>
              <p className='card-title'>1년 뒤 모이는 돈</p>
              <p className='card-sub'>이대로 매달 모으면?</p>
              <Skeleton variant='text' className='skeleton-highlight' />
              <button type='button' className='chip chip--primary chip--button' disabled>
                적금 찾기
              </button>
            </div>

            <div className='card card--daily'>
              <p className='card-title'>하루 권장 예산</p>
              <p className='card-sub'>한 달 30일 기준</p>
              <Skeleton variant='text' className='skeleton-cardValue' />
              <p className='card-sub'>씩 쓸 수 있어요!</p>
            </div>
          </div>

          <button type='button' className='card card--record' disabled>
            <span className='record-text'>전체 기록 모아보기</span>
            <AppImage className='record-arrow' src={iconArrowRight} alt='' />
          </button>
        </section>

        {/* 인사이트 영역 */}
        <section className='moneyCalcReport-insight'>
          <h2 className='insight-title'>{brand.shortName} 스마트 인사이트</h2>
          <div className='insight-card'>
            <div className='skeleton-insightLines'>
              <Skeleton variant='text' className='skeleton-insightLine' />
              <Skeleton variant='text' className='skeleton-insightLine' />
            </div>
          </div>
          <Skeleton variant='text' className='skeleton-tip' />
        </section>
      </main>

      <div className='moneyCalcReport-footer'>
        <button type='button' className='footer-button' disabled>
          월급 및 고정지출 수정하기
        </button>
      </div>
    </SkeletonGroup>
  )
}
