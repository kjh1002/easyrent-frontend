import Skeleton, { SkeletonGroup } from '../_common/Skeleton'
import '../../styles/alarm/Alarm.css'

const ROWS = 4

/** 알림 목록 로딩 상태 — 실제 .alarm-item 구조 그대로, 아이콘/라벨/시간/메시지 자리만 블록 */
export default function AlarmListSkeleton() {
  return (
    <SkeletonGroup className='alarm-list alarmList-skeleton' label='알림을 불러오는 중'>
      {Array.from({ length: ROWS }, (_, index) => (
        <div key={index} className='alarm-item'>
          <div className='alarm-itemIcon'>
            <Skeleton variant='circle' className='icon-image' />
          </div>
          <div className='alarm-content'>
            <div className='alarm-itemHeader'>
              <Skeleton variant='text' className='skeleton-label' />
              <Skeleton variant='text' className='skeleton-time' />
            </div>
            <Skeleton variant='text' className='skeleton-message' />
          </div>
        </div>
      ))}
    </SkeletonGroup>
  )
}
