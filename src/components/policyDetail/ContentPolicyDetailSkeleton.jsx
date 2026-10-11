import Skeleton, { SkeletonGroup } from '../_common/Skeleton'

import '../../styles/policyDetail/ContentPolicyDetail.css'

const BODY_LINES = ['100%', '96%', '88%', '100%', '72%', '100%', '92%', '84%', '100%', '58%']

/** 약관 상세 로딩 상태 — 제목/날짜/본문 줄 자리만 블록 */
export default function ContentPolicyDetailSkeleton() {
  return (
    <SkeletonGroup className='policyDetail-content policyDetail-skeleton' label='약관 내용을 불러오는 중'>
      <div className='content-info'>
        <Skeleton variant='text' className='skeleton-title' />
        <Skeleton variant='text' className='skeleton-date' />
      </div>
      <div className='content-policy'>
        <div className='policy-text'>
          <div className='skeleton-body'>
            {BODY_LINES.map((width, index) => (
              <Skeleton key={index} variant='text' className='skeleton-line' width={width} />
            ))}
          </div>
        </div>
      </div>
    </SkeletonGroup>
  )
}
