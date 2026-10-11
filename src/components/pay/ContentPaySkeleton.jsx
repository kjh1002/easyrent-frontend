import AppImage from '../_common/AppImage.jsx'
import Skeleton, { SkeletonGroup } from '../_common/Skeleton'
import iconInfoGray from '@img/pay/iconInfoGray.svg'
import iconHouseLight from '@img/pay/iconHouseLight.svg'
import iconStoreLight from '@img/pay/iconStoreLight.svg'
import iconETCLight from '@img/pay/iconETCLight.svg'
import arrowGray from '@img/my/arrowBlack.svg'
import '../../styles/pay/ContentPay.css'

const CATEGORY_ICONS = { house: iconHouseLight, store: iconStoreLight, etc: iconETCLight }
const ROWS = 2

/**
 * 페이 탭 계약 목록 로딩 스켈레톤.
 * 안내 문구·카테고리 아이콘·화살표·추가 버튼은 고정이므로 실제 그대로, 주소/금액/납부일만 블록.
 */
export default function ContentPaySkeleton({ category = 'house' }) {
  const icon = CATEGORY_ICONS[category] || iconHouseLight
  return (
    <SkeletonGroup className='content-hasValue contentPay-skeleton' label='월세 목록을 불러오는 중'>
      <div className='content-info'>
        <p className='info-text'>간편한 월세 결제 프로세스</p>
        <AppImage className='info-icon' src={iconInfoGray} alt='' />
      </div>
      <div className='content-payList'>
        {Array.from({ length: ROWS }, (_, index) => (
          <div key={index} className='payList-container'>
            <div className='payList-icon'>
              <AppImage className='icon-image' src={icon} alt='' />
            </div>
            <div className='payList-main'>
              <div className='payList-top'>
                <div className='payList-text'>
                  <Skeleton variant='text' className='skeleton-address' />
                  <Skeleton variant='text' className='skeleton-amount' />
                </div>
                <span className='payList-arrow' aria-hidden='true'>
                  <AppImage className='arrow-image' src={arrowGray} alt='' />
                </span>
              </div>
              <div className='payList-bottom'>
                <Skeleton variant='text' className='skeleton-date' />
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className='content-button'>
        <button className='button-add' type='button' disabled>+ 월세 정보 추가하기</button>
      </div>
    </SkeletonGroup>
  )
}
