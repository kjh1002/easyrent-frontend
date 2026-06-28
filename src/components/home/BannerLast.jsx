import { useNavigate } from 'react-router'
import imgBannerBg from '@img/home/banner-bg-white.svg'
import imgBannerBgWide from '@img/home/banner-bg-wide-white.svg'
import imgHouseIcon from '@img/navigationBar/homeOn.svg'

export default function BannerLast({ onOpenModal, hasPaid }) {
  const navigate = useNavigate()

  const handleClick = () => {
    if (hasPaid) {
      navigate('/pay/contract')
    } else {
      onOpenModal()
    }
  }
  return (
    <div className='home-banner'>
      <div className='banner-info last'>
        <picture className='info-bg'>
          <source srcSet={imgBannerBgWide} media='(min-width: 690px)' />
          <img src={imgBannerBg} alt='' />
        </picture>
        <div className='info-content'>
          <div className='content-icon'>
            <img src={imgHouseIcon} alt="" className='icon-home'/>
          </div>
          <div className='content-text'>
            <p className='text-title'>결제할 집 추가하기</p>
            <p className='text-description'>새로운 월세 정보를 등록하세요</p>
          </div>
        </div>
      </div>

      <div className='banner-firstPayment last'>
        <div className='firstPayment-info'></div>
        <button className='firstPayment-button' onClick={handleClick}>
          <span className='button-text'>추가 하기</span>
        </button>
      </div>
    </div>
  )
}
