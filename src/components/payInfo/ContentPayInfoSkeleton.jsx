import AppImage from '../_common/AppImage.jsx'
import Skeleton, { SkeletonGroup } from '../_common/Skeleton'
import iconHouse from '@img/home/house-icon.svg'
import iconStore from '@img/home/building-icon.svg'
import '../../styles/payInfo/ContentPayInfo.css'

/**
 * 월세 결제 정보 로딩 상태.
 * 배너 배경·아이콘·라벨·구분선·버튼은 실제 그대로, 주소/값 자리만 블록. 지난 결제일 pill 은 생략.
 */
export default function ContentPayInfoSkeleton({ category }) {
  return (
    <SkeletonGroup className='payInfo-content payInfo-skeleton' label='결제 정보를 불러오는 중'>
      <div className='payInfo-container'>
        <div className='container-title'>
          <div className='title-main'>
            <AppImage className='title-icon' src={category === 'store' ? iconStore : iconHouse} alt='' />
            <div className='title-text'>
              <Skeleton variant='text' className='on-primary skeleton-address' />
              <Skeleton variant='text' className='on-primary skeleton-addressDetail' />
            </div>
          </div>
        </div>

        <div className='container-main'>
          <div className='container-info'>
            <p className='info-text'>임대인</p>
            <Skeleton variant='text' className='skeleton-name' />
          </div>
          <div className='container-info'>
            <p className='info-text'>은행</p>
            <Skeleton variant='text' className='skeleton-name' />
          </div>
          <div className='container-info'>
            <p className='info-text'>계좌번호</p>
            <Skeleton variant='text' className='skeleton-account' />
          </div>
          <div className='container-info'>
            <p className='info-text'>통장 표시</p>
            <Skeleton variant='text' className='skeleton-alias' />
          </div>
          <hr className='container-divider' />
          <div className='container-info'>
            <p className='info-text'>다음 월세 납부 예상일</p>
            <Skeleton variant='text' className='skeleton-date' />
          </div>
          <div className='container-info'>
            <p className='info-text'>월세</p>
            <Skeleton variant='text' className='skeleton-amount' />
          </div>
          <div className='container-info'>
            <p className='info-text'>관리비</p>
            <Skeleton variant='text' className='skeleton-amount' />
          </div>
          <div className='container-info'>
            <p className='info-text light'>결제 수수료 <Skeleton variant='text' className='skeleton-feeRate' /></p>
            <Skeleton variant='text' className='skeleton-fee' />
          </div>
          <div className='container-info button'>
            <p className='info-text'>쿠폰 적용하기</p>
          </div>
          <hr className='container-divider' />
          <div className='container-info'>
            <p className='info-text'>총 결제 금액</p>
            <Skeleton variant='text' className='skeleton-total' />
          </div>
          <div className='container-button'>
            <button className='button-detail' type='button' disabled>상세보기</button>
            <button className='button-pay' type='button' disabled>지금 결제하기</button>
          </div>
        </div>
      </div>
    </SkeletonGroup>
  )
}
