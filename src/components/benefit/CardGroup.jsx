import { useState, useEffect } from 'react'
import cardBg from '@img/benefit/cardBg.svg'
import infoIcon from '@img/benefit/infoIcon.svg'
import ModalPointInfo from './ModalPointInfo'
import { getPoints, getCoupons } from '../../js/apis/user/point'

import '../../styles/benefit/CardGroup.css'
import { Link } from 'react-router-dom'

export default function CardGroup() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [points, setPoints] = useState(null)
  const [couponCount, setCouponCount] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      const pointData = await getPoints()
      const couponData = await getCoupons()
      setPoints(pointData.totalPoints)
      setCouponCount(couponData.length)
    }
    fetchData()
  }, [])

  const handleInfoClick = () => {
    setIsModalOpen(true)
  }

  const handleModalClose = () => {
    setIsModalOpen(false)
  }

  if (points === null) return null

  const formatNumber = (num) => {
    return num.toLocaleString()
  }

  return (
    <div className='benefit-cardGroup'>
      {/* 적립 포인트 카드 */}
      <div className='cardGroup-card'>
        <img className='card-bg' src={cardBg} alt='' />
        <div className='card-overlay'></div>
        <div className='card-content'>
          <div className='content-text'>
            <div className='text-header'>
              <span className='header-label'>사용 가능한 <span className='highlight'>적립 포인트</span></span>
              <button className='header-infoButton' onClick={handleInfoClick}>
                <img src={infoIcon} alt='' className='button-image' />
              </button>
            </div>
            <p className='text-amount'>{formatNumber(points)}P</p>
          </div>

          <div className='content-button'>
            <Link className='button-detail' to='./point'>
              <span className='button-text'>적립 내역 보기</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 보유 쿠폰 카드 */}
      <div className='cardGroup-card'>
        <img className='card-bg' src={cardBg} alt='' />
        <div className='card-overlay'></div>
        <div className='card-content'>
          <div className='content-text'>
            <div className='text-header'>
              <span className='header-label'>사용 가능한 <span className='highlight'>보유 쿠폰</span></span>
            </div>
            <p className='text-amount'>{couponCount}장</p>
          </div>

          <div className='content-button'>
            <Link className='button-detail' to='./coupon'>
              <span className='button-text'>쿠폰함</span>
            </Link>
          </div>
        </div>
      </div>

      <ModalPointInfo isOpen={isModalOpen} onClose={handleModalClose} />
    </div>
  )
}
