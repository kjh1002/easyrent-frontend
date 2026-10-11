import Skeleton, { SkeletonGroup } from '../_common/Skeleton'
import '../../styles/moneyCalc/RecordsListMoneyCalc.css'

const ROWS = 2
const METRIC_LABELS = ['총 수입', '고정 지출', '실제 가용 금액']

/** 전체 기록 목록 로딩 상태 — 실제 .records-item 구조 그대로, 날짜/금액 자리만 블록 (삭제 버튼·라벨은 실제) */
export default function RecordsListMoneyCalcSkeleton() {
  return (
    <SkeletonGroup className='records-list recordsList-skeleton' label='기록을 불러오는 중'>
      {Array.from({ length: ROWS }, (_, index) => (
        <div key={index} className='records-item'>
          <div className='item-head'>
            <Skeleton variant='text' className='skeleton-date' />
            <button type='button' className='item-delete' disabled>삭제</button>
          </div>
          <div className='item-metrics'>
            {METRIC_LABELS.map((label, rowIndex) => (
              <div
                key={label}
                className={`metrics-row${rowIndex === METRIC_LABELS.length - 1 ? ' metrics-row--highlight' : ''}`}
              >
                <span className='metrics-label'>{label}</span>
                <Skeleton variant='text' className='skeleton-value' />
              </div>
            ))}
          </div>
        </div>
      ))}
    </SkeletonGroup>
  )
}
