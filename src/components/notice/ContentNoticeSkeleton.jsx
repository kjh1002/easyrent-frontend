import Skeleton, { SkeletonGroup } from '../_common/Skeleton'
import '../../styles/notice/ContentNotice.css'

const ROWS = 4

/** 공지 목록 로딩 상태 — 실제 .notice-container 카드 그대로, 제목/날짜 자리만 블록 */
export default function ContentNoticeSkeleton() {
  return (
    <SkeletonGroup className='notice-content notice-skeleton' label='공지사항을 불러오는 중'>
      <div className='notice-noticeList'>
        {Array.from({ length: ROWS }, (_, index) => (
          <div key={index} className='notice-container'>
            <div className='container-title'>
              <Skeleton variant='text' className='skeleton-title' />
            </div>
            <Skeleton variant='text' className='skeleton-date' />
          </div>
        ))}
      </div>
    </SkeletonGroup>
  )
}
