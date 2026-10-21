import imgBannerBg from '@img/home/banner-bg.svg'
import imgBannerBgWide from '@img/home/banner-bg-wide.svg'
import imgGreenDot from '@img/home/green-dot.svg'
import imgHouseIcon from '@img/home/house-icon.svg'
import { Link } from 'react-router-dom'
import { formatFeePercent } from '../../js/funtions/format/currency'

export default function BannerInit({ onOpenModal, feeRate }) {
  return (
    <div className='home-banner'>
      <div className='banner-info'>
        <picture className='info-bg'>
          <source srcSet={imgBannerBgWide} media='(min-width: 690px)' />
          <img src={imgBannerBg} alt='' />
        </picture>
        <div className='info-content'>
          <div className='content-top'>
            <div className='top-label'>
              <img src={imgHouseIcon} alt='' className='label-icon' />
              <span className='label-text'>월세 결제 시작하기</span>
            </div>
            <Link className='top-badge' to='/benefit/coupon'>
              <span className='badge-text'>내 수수료 {feeRate != null ? `${formatFeePercent(feeRate)}%` : ''}</span>
              <img src={imgGreenDot} alt='' className='badge-dot' />
            </Link>
          </div>
          <div className='content-main'>
            <div className='main-title'>
              <p className='title-text'>주소를<br />등록해주세요</p>
            </div>
            <p className='main-description'>월세, 카드로 간편하게</p>
          </div>
        </div>
      </div>

      {/* [혜택 종료 2026-10] 신규 가입 첫 결제 수수료 0원 쿠폰 종료 — 혜택 문구만 숨기고 버튼은 BannerLast 와 같은 구조로 유지 */}
      <div className='banner-firstPayment'>
        <div className='firstPayment-info'>
          {/* <p className='info-label'>첫 결제 혜택</p>
          <p className='info-value'>수수료 0원</p> */}
        </div>
        <button className='firstPayment-button' onClick={onOpenModal}>
          <span className='button-text'>첫 결제 하기</span>
        </button>
      </div>
    </div>
  )
}
