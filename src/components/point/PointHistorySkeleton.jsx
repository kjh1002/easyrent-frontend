import Skeleton, { SkeletonGroup } from '../_common/Skeleton'
import '../../styles/point/PointHistory.css'

const ROWS = 4

/** 포인트 내역 로딩 상태 — 실제 .historyList-content 구조 그대로, 설명/날짜/포인트 자리만 블록 */
export default function PointHistorySkeleton() {
  return (
    <SkeletonGroup className='point-history pointHistory-skeleton' label='포인트 내역을 불러오는 중'>
      <div className='history-historyList'>
        {Array.from({ length: ROWS }, (_, index) => (
          <div key={index} className='historyList-content'>
            <div className='content-text'>
              <Skeleton variant='text' className='skeleton-title' />
              <Skeleton variant='text' className='skeleton-date' />
            </div>
            <Skeleton variant='text' className='skeleton-value' />
          </div>
        ))}
      </div>
    </SkeletonGroup>
  )
}
