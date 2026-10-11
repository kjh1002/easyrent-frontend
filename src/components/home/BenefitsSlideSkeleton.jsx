import Skeleton, { SkeletonGroup } from '../_common/Skeleton'
import brand from '@brand'
import '../../styles/home/BenefitsSlide.css'

export default function BenefitsSlideSkeleton() {
  return (
    <SkeletonGroup className='home-benefitsSlide benefitsSlide-skeleton' label='혜택 정보를 불러오는 중'>
      <div className='benefits-header'>
        <p className='header-title'>{brand.shortName}를 이용하면 이게 좋아요</p>
      </div>
      <div className='benefits-slider'>
        <div className='benefits-card'>
          <div className='card-main'>
            <Skeleton variant='circle' className='card-icon' />
            <div className='card-text'>
              <Skeleton variant='text' className='skeleton-title' />
              <Skeleton variant='text' className='skeleton-description' />
            </div>
          </div>
          <div className='card-tail'>
            <Skeleton variant='text' className='skeleton-tail' />
          </div>
        </div>
      </div>
    </SkeletonGroup>
  )
}
