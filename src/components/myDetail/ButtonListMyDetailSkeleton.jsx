import AppImage from '../_common/AppImage.jsx'
import Skeleton, { SkeletonGroup } from '../_common/Skeleton'
import arrowThin from '@img/my/arrowThin.svg'

import '../../styles/myDetail/ButtonListMyDetail.css'

const INFO_ROWS = [
  { name: '이름', slot: 'skeleton-name' },
  { name: '이메일', slot: 'skeleton-email' },
  { name: '휴대폰 번호', slot: 'skeleton-phone' },
  { name: '생년월일', slot: 'skeleton-birth' },
]

/** 내 정보 상세 로딩 상태 — 카드/제목/항목명/화살표는 실제 그대로, 소셜 배지와 값 자리만 블록 */
export default function ButtonListMyDetailSkeleton() {
  return (
    <SkeletonGroup className='myDetail-buttonList buttonListMyDetail-skeleton' label='내 정보를 불러오는 중'>
      <div className='buttonList-container'>
        <div className='container-title'>
          <p className='title-text'>로그인 정보</p>
        </div>
        <div className='container-button'>
          <p className='button-name'>소셜 로그인</p>
          <div className='button-info'>
            <Skeleton variant='rect' className='skeleton-badge' />
          </div>
        </div>
      </div>
      <div className='buttonList-container'>
        <div className='container-title'>
          <p className='title-text'>기본 정보</p>
        </div>
        {INFO_ROWS.map(({ name, slot }) => (
          <div className='container-button' key={name}>
            <p className='button-name'>{name}</p>
            <span className='button-info'>
              <Skeleton variant='text' className={slot} />
              <AppImage className='info-arrow' src={arrowThin} alt='' />
            </span>
          </div>
        ))}
      </div>
      <span className='buttonList-withdraw'>
        <p className='withdraw-text'>회원탈퇴</p>
      </span>
    </SkeletonGroup>
  )
}
