import AppImage from '../_common/AppImage.jsx'
import Skeleton, { SkeletonGroup } from '../_common/Skeleton'
import cardBg from '@img/benefit/cardBg.svg'
import infoIcon from '@img/benefit/infoIcon.svg'
import '../../styles/benefit/CardGroup.css'

/** 카드 배경·라벨·버튼 문구는 고정이므로 실제 그대로, 포인트/쿠폰 수치만 블록 */
export default function CardGroupSkeleton() {
  return (
    <SkeletonGroup className='benefit-cardGroup cardGroup-skeleton' label='쿠폰을 불러오는 중'>
      {/* [포인트 종료 2026-10] 적립 포인트 카드 스켈레톤
      <div className='cardGroup-card'>
        <AppImage className='card-bg' src={cardBg} alt='' />
        <div className='card-overlay'></div>
        <div className='card-content'>
          <div className='content-text'>
            <div className='text-header'>
              <span className='header-label'>사용 가능한 <span className='highlight'>적립 포인트</span></span>
              <span className='header-infoButton' aria-hidden='true'>
                <AppImage src={infoIcon} alt='' className='button-image' />
              </span>
            </div>
            <Skeleton variant='text' className='on-primary skeleton-amount' />
          </div>
          <div className='content-button'>
            <span className='button-detail'>
              <span className='button-text'>적립 내역 보기</span>
            </span>
          </div>
        </div>
      </div>
      */}

      <div className='cardGroup-card'>
        <AppImage className='card-bg' src={cardBg} alt='' />
        <div className='card-overlay'></div>
        <div className='card-content'>
          <div className='content-text'>
            <div className='text-header'>
              <span className='header-label'>사용 가능한 <span className='highlight'>보유 쿠폰</span></span>
            </div>
            <Skeleton variant='text' className='on-primary skeleton-amount' />
          </div>
          <div className='content-button'>
            <span className='button-detail'>
              <span className='button-text'>쿠폰함</span>
            </span>
          </div>
        </div>
      </div>
    </SkeletonGroup>
  )
}
