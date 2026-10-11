import AppImage from '../_common/AppImage.jsx'
import Skeleton, { SkeletonGroup } from '../_common/Skeleton'
import userIcon from '@img/my/userIcon.svg'
import arrowBlack from '@img/my/arrowBlack.svg'
import '../../styles/my/UserInfo.css'

/** 프로필 아이콘·상세 화살표는 고정이므로 실제 그대로, 이름·이메일만 블록 */
export default function UserInfoSkeleton() {
  return (
    <SkeletonGroup className='my-info userInfo-skeleton' label='회원 정보를 불러오는 중'>
      <div className='info-profile'>
        <AppImage className='profile-image' src={userIcon} alt='' />
        <div className='profile-text'>
          <Skeleton variant='text' className='skeleton-name on-surface' />
          <Skeleton variant='text' className='skeleton-email on-surface' />
        </div>
      </div>
      <span className='info-detail' aria-hidden='true'>
        <AppImage className='detail-icon' src={arrowBlack} alt='' />
      </span>
    </SkeletonGroup>
  )
}
