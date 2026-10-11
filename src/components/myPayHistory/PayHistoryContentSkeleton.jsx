import AppImage from '../_common/AppImage.jsx'
import Skeleton, { SkeletonGroup } from '../_common/Skeleton'
import iconHome from '@img/pay/iconHome.svg'
import '../../styles/myPayHistory/PayHistoryContent.css'

const ROWS = 3

/**
 * 결제 내역 목록 로딩 상태.
 * 카드·카테고리 아이콘·상태 배지 틀은 실제 그대로, 배지 문구/주소/금액/날짜/유형 자리만 블록.
 */
export default function PayHistoryContentSkeleton() {
  return (
    <SkeletonGroup className='payHistory-content payHistoryContent-skeleton' label='결제 내역을 불러오는 중'>
      <div className='history-historyList'>
        {Array.from({ length: ROWS }, (_, index) => (
          <div key={index} className='historyList-container'>
            <div className='container-image'>
              <AppImage className='image-icon' src={iconHome} alt='' />
              <div className='image-badge'>
                <Skeleton variant='text' className='skeleton-badge' />
              </div>
            </div>
            <div className='container-text'>
              <div className='text-title'>
                <Skeleton variant='text' className='skeleton-address' />
                <Skeleton variant='text' className='skeleton-price' />
              </div>
              <div className='text-description'>
                <Skeleton variant='text' className='skeleton-date' />
                <Skeleton variant='text' className='skeleton-type' />
              </div>
            </div>
          </div>
        ))}
      </div>
    </SkeletonGroup>
  )
}
