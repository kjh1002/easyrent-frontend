import AppImage from '../_common/AppImage.jsx'
import Skeleton, { SkeletonGroup } from '../_common/Skeleton'
import arrowGray from '@img/home/chevron-right-gray.svg'

import '../../styles/counsel/ListFAQ.css'

const ROWS = 3

/** 고객센터 FAQ 목록 로딩 상태 — 제목·행 카드·화살표는 실제 그대로, 카테고리/질문 자리만 블록 */
export default function ListFAQSkeleton() {
  return (
    <SkeletonGroup className='counsel-FAQ listFAQ-skeleton' label='자주 묻는 질문을 불러오는 중'>
      <p className='FAQ-title'>자주 묻는 질문</p>
      <div className='FAQ-questionList'>
        {Array.from({ length: ROWS }, (_, index) => (
          <div className='questionList-question' key={index}>
            <div className='question-text'>
              <Skeleton variant='text' className='skeleton-type' />
              <Skeleton variant='text' className='skeleton-title' />
            </div>
            <AppImage className='question-icon' src={arrowGray} alt='' />
          </div>
        ))}
      </div>
    </SkeletonGroup>
  )
}
