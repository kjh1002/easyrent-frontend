import Skeleton, { SkeletonGroup } from '../_common/Skeleton'
import '../../styles/noticeDetail/ContentNoticeDetail.css'

const BODY_LINES = ['100%', '92%', '96%', '70%', '100%', '84%', '48%']

/** 공지 상세 로딩 상태 — 제목/날짜/본문 줄 자리만 블록 */
export default function ContentNoticeDetailSkeleton() {
  return (
    <SkeletonGroup className='noticeDetail-content noticeDetail-skeleton' label='공지사항을 불러오는 중'>
      <div className='content-title'>
        <div className='title-text'>
          <div className='text-name'>
            <Skeleton variant='text' className='skeleton-name' />
          </div>
          <Skeleton variant='text' className='skeleton-date' />
        </div>
      </div>
      <div className='content-main'>
        <div className='skeleton-body'>
          {BODY_LINES.map((width, index) => (
            <Skeleton key={index} variant='text' className='skeleton-line' width={width} />
          ))}
        </div>
      </div>
    </SkeletonGroup>
  )
}
