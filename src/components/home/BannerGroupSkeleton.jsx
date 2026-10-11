import AppImage from '../_common/AppImage.jsx'
import Skeleton, { SkeletonGroup } from '../_common/Skeleton'
import imgBannerBg from '@img/home/banner-bg.svg'
import imgBannerBgWide from '@img/home/banner-bg-wide.svg'
import imgHouseIcon from '@img/home/house-icon.svg'
import '../../styles/home/Banner.css'

/**
 * 홈 배너 로딩 스켈레톤.
 * Banner/BannerInit 과 같은 마크업·클래스를 쓰고, 배경 이미지·집 아이콘·버튼처럼
 * 데이터와 무관한 요소는 실제 그대로 렌더한다. 주소/배지/금액/날짜/버튼 문구만 블록.
 */
export default function BannerGroupSkeleton() {
  return (
    <SkeletonGroup className='home-banner-group' label='월세 정보를 불러오는 중'>
      <div className='home-banner banner-skeleton'>
        <div className='banner-info'>
          <picture className='info-bg'>
            <source srcSet={imgBannerBgWide} media='(min-width: 690px)' />
            <AppImage src={imgBannerBg} alt='' />
          </picture>
          <div className='info-content'>
            <div className='content-top'>
              <div className='top-label'>
                <AppImage src={imgHouseIcon} alt='' className='label-icon' />
                <Skeleton variant='text' className='on-primary skeleton-label' />
              </div>
              <Skeleton className='on-primary skeleton-badge' />
            </div>
            <div className='content-main banner'>
              <div className='main-title'>
                <Skeleton variant='text' className='on-primary skeleton-titleInfo' />
                <Skeleton variant='text' className='on-primary skeleton-title' />
              </div>
            </div>
          </div>
        </div>
        <div className='banner-firstPayment'>
          <div className='firstPayment-info'>
            <Skeleton variant='text' className='skeleton-infoLabel' />
            <Skeleton variant='text' className='skeleton-infoValue' />
          </div>
          <span className='firstPayment-button' aria-hidden='true'>
            <Skeleton variant='text' className='on-primary skeleton-buttonText' />
          </span>
        </div>
      </div>
    </SkeletonGroup>
  )
}
