import AppImage from '../_common/AppImage.jsx'
import Skeleton, { SkeletonGroup } from '../_common/Skeleton'
import imgChevronRightGray from '@img/home/chevron-right-gray.svg'
import '../../styles/benefit/EventGroup.css'

const ROWS = 3

export default function EventGroupSkeleton() {
  return (
    <SkeletonGroup className='benefit-eventGroup eventGroup-skeleton' label='이벤트를 불러오는 중'>
      {Array.from({ length: ROWS }, (_, index) => (
        <div key={index} className='eventGroup-item'>
          <div className='item-content'>
            <Skeleton variant='circle' className='item-icon' />
            <div className='item-text'>
              <div className='text-titleRow'>
                <Skeleton variant='text' className='skeleton-title' />
                <Skeleton className='skeleton-badge' />
              </div>
              <Skeleton variant='text' className='skeleton-description' />
            </div>
          </div>
          <span className='item-button' aria-hidden='true'>
            <AppImage className='button-icon' src={imgChevronRightGray} alt='' />
          </span>
        </div>
      ))}
    </SkeletonGroup>
  )
}
