import AppImage from '../_common/AppImage.jsx'
import Skeleton, { SkeletonGroup } from '../_common/Skeleton'
import HeaderSimpleGasBill from './HeaderSimpleGasBill'

import imgBannerBg from '@img/home/banner-bg.svg'

import '../../styles/gasBill/GasBill.css'
import '../../styles/gasBill/BannerGasBill.css'
import '../../styles/gasBill/GraphGasBill.css'
import '../../styles/gasBill/HistoryGasBill.css'
import '../../styles/gasBill/TipGasBill.css'

const Y_AXIS_ROWS = 5
const BAR_HEIGHTS = ['40%', '60%', '50%', '70%']
const HISTORY_ROWS = 2
const MONTHS_PER_CARD = 3
const TIP_ROWS = 2

/**
 * 가스비 예측 리포트 로딩 스켈레톤.
 * 헤더·배너 배경·카드 컨테이너·고정 문구("지난달 대비", "요금 추이", "예측 기록", "다음 달 예측", 팁 번호)는 실제 그대로,
 * 예측 월/금액/증감, 그래프 축·막대·월 라벨, 기록 건수/날짜/월별 금액/예측값, 팁 문장만 블록.
 */
export default function GasBillSkeleton() {
  return (
    <SkeletonGroup className='gasBill gasBill-skeleton' label='가스비 예측을 불러오는 중'>
      <HeaderSimpleGasBill title={'가스비 예측'} onAdd={() => {}} />
      <div className='gasBill-content'>
        {/* 배너 */}
        <div className='gasBill-banner'>
          <AppImage src={imgBannerBg} alt='' className='banner-bg' />
          <div className='banner-container'>
            <div className='container-title'>
              <p className='title-text'>
                <Skeleton variant='text' className='on-primary skeleton-month' />
              </p>
              <p className='title-text'>
                <Skeleton variant='text' className='on-primary skeleton-amount' />
              </p>
            </div>
            <div className='container-predict'>
              <p className='predict-title'>지난달 대비</p>
              <p className='predict-value'>
                <Skeleton variant='text' className='on-primary skeleton-diff' />
              </p>
            </div>
          </div>
        </div>

        {/* 요금 추이 그래프 */}
        <div className='gasBill-graph'>
          <p className='graph-title'>요금 추이</p>
          <div className='graph-content'>
            <div className='graph-yaxis'>
              {Array.from({ length: Y_AXIS_ROWS }, (_, index) => (
                <Skeleton key={index} variant='text' className='skeleton-axis' />
              ))}
            </div>
            <div className='graph-chart'>
              <div className='chart-bars'>
                {BAR_HEIGHTS.map((height, index) => (
                  <div className='bar-group' key={index}>
                    <div className='bar-wrapper'>
                      <Skeleton className='skeleton-bar' height={height} />
                    </div>
                    <Skeleton variant='text' className='skeleton-barLabel' />
                  </div>
                ))}
              </div>
              <div className='chart-baseline' />
            </div>
          </div>
        </div>

        {/* 예측 기록 */}
        <div className='gasBill-history'>
          <div className='history-header'>
            <p className='header-title'>예측 기록</p>
            <Skeleton variant='text' className='skeleton-count' />
          </div>
          <div className='history-list'>
            {Array.from({ length: HISTORY_ROWS }, (_, cardIndex) => (
              <div className='list-card' key={cardIndex}>
                <Skeleton variant='text' className='skeleton-date' />
                <div className='card-content'>
                  <div className='content-months'>
                    {Array.from({ length: MONTHS_PER_CARD }, (_, monthIndex) => (
                      <div className='months-item' key={monthIndex}>
                        <Skeleton variant='text' className='skeleton-monthLabel' />
                        <Skeleton variant='text' className='skeleton-monthValue' />
                      </div>
                    ))}
                  </div>
                  <div className='content-predict'>
                    <p className='predict-label'>다음 달 예측</p>
                    <Skeleton variant='text' className='skeleton-predict' />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 절약 팁 */}
        <div className='gasBill-tip'>
          <p className='tip-title'>가스비 절약 팁</p>
          <div className='tip-list'>
            {Array.from({ length: TIP_ROWS }, (_, index) => (
              <div className='list-item' key={index}>
                <div className='item-number'>{index + 1}</div>
                <Skeleton variant='text' className='skeleton-tipText' />
              </div>
            ))}
          </div>
        </div>
      </div>
    </SkeletonGroup>
  )
}
