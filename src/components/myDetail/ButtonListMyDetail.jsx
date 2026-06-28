import badgeKakao from '@img/my/badgeKakao.svg'
import badgeNaver from '@img/my/badgeNaver.svg'
import arrowThin from '@img/my/arrowThin.svg'

import '../../styles/myDetail/ButtonListMyDetail.css'
import { Link } from 'react-router-dom'
import { formatEmailDisplay } from '../../js/funtions/format/email'

const SOCIAL_BADGES = {
  kakao: badgeKakao,
  naver: badgeNaver,
}

export default function ButtonListMyDetail({ userDetail }) {
  if (!userDetail) return null

  return (
    <div className='myDetail-buttonList'>
      <div className='buttonList-container'>
        <div className='container-title'>
          <p className='title-text'>로그인 정보</p>
        </div>
        <div className='container-button'>
          <p className='button-name'>소셜 로그인</p>
          <div className='button-info'>
            <img className='info-badge' src={SOCIAL_BADGES[userDetail.socialType]} alt="" />
          </div>
        </div>
      </div>
      <div className='buttonList-container'>
        <div className='container-title'>
          <p className='title-text'>기본 정보</p>
        </div>
        <div className='container-button'>
          <p className='button-name'>이름</p>
          <Link className='button-info' to='/my/edit/name' state={{ defaultValue: userDetail.name }}>
            <p className='info-text'>{userDetail.name?.trim() || '이름을 입력해주세요'}</p>
            <img className='info-arrow' src={arrowThin} alt="" />
          </Link>
        </div>
        <div className='container-button'>
          <p className='button-name'>이메일</p>
          <Link className='button-info' to='/my/edit/email' state={{ defaultValue: userDetail.email }}>
            <p className='info-text'>{formatEmailDisplay(userDetail.email)}</p>
            <img className='info-arrow' src={arrowThin} alt="" />
          </Link>
        </div>
        <div className='container-button'>
          <p className='button-name'>휴대폰 번호</p>
          <Link className='button-info' to='/my/edit/phone' state={{ defaultValue: userDetail.phone }}>
            <p className='info-text'>{userDetail.phone}</p>
            <img className='info-arrow' src={arrowThin} alt="" />
          </Link>
        </div>
        <div className='container-button'>
          <p className='button-name'>생년월일</p>
          <Link className='button-info' to='/my/edit/birth' state={{ defaultValue: userDetail.birthDate }}>
            <p className='info-text'>{userDetail.birthDate}</p>
            <img className='info-arrow' src={arrowThin} alt="" />
          </Link>
        </div>
      </div>
      <Link className='buttonList-withdraw' to='/my/withdraw'>
        <p className='withdraw-text'>회원탈퇴</p>
      </Link>
    </div>
  )
}
