import AppImage from '../_common/AppImage.jsx'
import Skeleton, { SkeletonGroup } from '../_common/Skeleton'
import imgXClose from '@img/home/x-close.svg'
import '../../styles/home/Notification.css'

export default function NotificationSkeleton() {
  return (
    <SkeletonGroup className='home-notification notification-skeleton' label='공지를 불러오는 중'>
      <div className='notification-content'>
        <div className='notification-icon'>
          <Skeleton variant='circle' className='icon-image' />
        </div>
        <div className='notification-text'>
          <Skeleton variant='text' className='skeleton-label' />
          <Skeleton variant='text' className='skeleton-title' />
          <Skeleton variant='text' className='skeleton-description' />
        </div>
      </div>
      <span className='notification-close' aria-hidden='true'>
        <AppImage src={imgXClose} alt='' className='close-icon' />
      </span>
    </SkeletonGroup>
  )
}
