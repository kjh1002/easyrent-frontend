import AppImage from '../_common/AppImage.jsx'
import Skeleton, { SkeletonGroup } from '../_common/Skeleton'
import couponBg from '@img/benefit/couponBg.svg'
import couponBgGray from '@img/benefit/couponBgGray.svg'
import '../../styles/coupon/CouponList.css'

const AVAILABLE_ROWS = 2
const USED_ROWS = 1

/** 쿠폰 카드 한 장 — 배경·할인 원은 실제 그대로, 제목/설명/기한/할인값 자리만 블록 */
function CouponCardSkeleton({ bg }) {
  return (
    <div className='list-container'>
      <AppImage className='list-bg' src={bg} alt='' />
      <div className='list-card'>
        <div className='card-info'>
          <div className='info-text'>
            <Skeleton variant='text' className='skeleton-title' />
            <Skeleton variant='text' className='skeleton-description' />
          </div>
          <Skeleton variant='text' className='skeleton-expiry' />
        </div>
        <div className='card-discount'>
          <Skeleton variant='text' className='on-primary skeleton-discount' />
        </div>
      </div>
    </div>
  )
}

/** 쿠폰 목록 로딩 상태 — 섹션 제목은 고정이므로 실제 그대로 */
export default function CouponListSkeleton() {
  return (
    <SkeletonGroup className='coupon-couponList couponList-skeleton' label='쿠폰을 불러오는 중'>
      <div className='coupon-section'>
        <span className='section-title'>사용 가능한 쿠폰</span>
        <div className='section-list'>
          {Array.from({ length: AVAILABLE_ROWS }, (_, index) => (
            <CouponCardSkeleton key={index} bg={couponBg} />
          ))}
        </div>
      </div>

      <div className='coupon-section used'>
        <span className='section-title'>사용/만료된 쿠폰</span>
        <div className='section-list'>
          {Array.from({ length: USED_ROWS }, (_, index) => (
            <CouponCardSkeleton key={index} bg={couponBgGray} />
          ))}
        </div>
      </div>
    </SkeletonGroup>
  )
}
