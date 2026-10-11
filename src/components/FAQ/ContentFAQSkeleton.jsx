import AppImage from '../_common/AppImage.jsx'
import Skeleton, { SkeletonGroup } from '../_common/Skeleton'
import arrowGray from '@img/home/chevron-right-gray.svg'

import '../../styles/FAQ/ContentFAQ.css'

const ANSWER_LINES = ['100%', '94%', '88%', '100%', '76%', '52%']

/** FAQ 상세 로딩 상태 — 질문/카테고리/답변 줄 자리만 블록, 하단 상담 안내 카드는 실제 그대로 */
export default function ContentFAQSkeleton() {
  return (
    <SkeletonGroup className='FAQ-content contentFAQ-skeleton' label='자주 묻는 질문을 불러오는 중'>
      <div className='content-title'>
        <Skeleton variant='text' className='skeleton-question' />
        <Skeleton variant='text' className='skeleton-type' />
      </div>
      <div className='content-answer'>
        <div className='skeleton-body'>
          {ANSWER_LINES.map((width, index) => (
            <Skeleton key={index} variant='text' className='skeleton-line' width={width} />
          ))}
        </div>
      </div>
      <div className='content-counsel'>
        <div className='counsel-text'>
          <p className='text-title'>더 궁금한 점이 있으신가요?</p>
          <p className='text-description'>고객센터로 1:1 카카오톡 상담으로 친절하게 답변드리겠습니다</p>
        </div>
        <AppImage className='counsel-icon' src={arrowGray} alt='' />
      </div>
    </SkeletonGroup>
  )
}
