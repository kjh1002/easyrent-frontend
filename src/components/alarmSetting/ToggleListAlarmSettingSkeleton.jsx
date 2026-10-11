import Skeleton, { SkeletonGroup } from '../_common/Skeleton'
import '../../styles/alarmSetting/ToggleListAlarmSetting.css'

const GROUPS = 2
const ROWS = 2

/** 알림 설정 로딩 상태 — 그룹/행/구분선/토글 모양은 실제 그대로, 그룹명·설명·항목명·항목 설명 자리만 블록 */
export default function ToggleListAlarmSettingSkeleton() {
  return (
    <SkeletonGroup className='alarmSetting-toggleList toggleListAlarmSetting-skeleton' label='알림 설정을 불러오는 중'>
      {Array.from({ length: GROUPS }, (_, groupIndex) => (
        <div key={groupIndex}>
          {groupIndex > 0 && <div className='toggleList-divider'></div>}
          <div className='toggleList-container'>
            <div className='toggleList-title'>
              <Skeleton variant='text' className='skeleton-title' />
            </div>
            <Skeleton variant='text' className='skeleton-description' />
            <div className='toggleList-toggle'>
              {Array.from({ length: ROWS }, (_, index) => (
                <div className='toggle-container' key={index}>
                  <div className='container-text'>
                    <Skeleton variant='text' className='skeleton-name' />
                    <Skeleton variant='text' className='skeleton-itemDescription' />
                  </div>
                  <div className='toggle-button' aria-hidden='true'>
                    <div className='button-circle'></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </SkeletonGroup>
  )
}
