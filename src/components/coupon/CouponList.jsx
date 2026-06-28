import { useState, useEffect } from 'react'
import couponBg from '@img/benefit/couponBg.svg'
import couponBgOn from '@img/benefit/couponBgOn.svg'
import couponBgGray from '@img/benefit/couponBgGray.svg'
import { getAvailableCoupons, getUsedExpiredCoupons } from '../../js/apis/user/coupon'

import '../../styles/coupon/CouponList.css'

// 날짜 포맷팅 (2026-02-28 -> 2026년 2월 28일). null이면 기한 없음 (사용 완료는 사용한 쿠폰 섹션에서만)
const formatDate = (dateString) => {
  if (!dateString) return '기한 없음'
  const date = new Date(dateString)
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()
  return `~ ${year}년 ${month}월 ${day}일까지`
}

// 사용/만료된 쿠폰용: 어제/그저께는 "어제 만료", "그저께 만료"로 표시
const formatUsedExpiredDate = (dateString) => {
  if (!dateString) return '기한 없음'
  const date = new Date(dateString)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  date.setHours(0, 0, 0, 0)
  const diffMs = today - date
  const diffDays = Math.floor(diffMs / (24 * 60 * 60 * 1000))
  if (diffDays === 1) return '어제 만료'
  if (diffDays === 2) return '그저께 만료'
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()
  return `~ ${year}년 ${month}월 ${day}일까지`
}

// 할인 표시: FEE_DISCOUNT 는 % 표기, 그 외는 정액으로 처리 (현 카탈로그는 FEE_DISCOUNT 만 존재)
const formatDiscountLabel = (coupon) => {
  const d = coupon.discount ?? coupon.discountValue ?? 0
  if (coupon.discountType === 'FEE_DISCOUNT') {
    return `${Number(d)}%`
  }
  return `${Number(d).toLocaleString()}원`
}

export default function CouponList({ selectedCoupon = null, onCouponSelect }) {
  const [availableCoupons, setAvailableCoupons] = useState([])
  const [usedCoupons, setUsedCoupons] = useState([])

  useEffect(() => {
    const fetchCoupons = async () => {
      const available = await getAvailableCoupons()
      const usedExpired = await getUsedExpiredCoupons(7)
      setAvailableCoupons(available)
      setUsedCoupons(usedExpired)
    }
    fetchCoupons()
  }, [])

  const handleCouponClick = (coupon) => {
    // 이미 선택된 쿠폰을 다시 클릭하면 선택 해제, 아니면 새로 선택
    if (selectedCoupon?.id === coupon.id) {
      onCouponSelect?.(null)
    } else {
      onCouponSelect?.(coupon)
    }
  }

  return (
    <div className='coupon-couponList'>
      <div className='coupon-section'>
        <span className='section-title'>사용 가능한 쿠폰</span>
        <div className='section-list'>
          {availableCoupons.map((coupon) => {
            const isSelected = selectedCoupon?.id === coupon.id
            return (
              <div
                key={coupon.id}
                className={`list-container ${isSelected ? 'selected' : ''}`}
                onClick={() => handleCouponClick(coupon)}
              >
                <img className='list-bg' src={isSelected ? couponBgOn : couponBg} alt='' />
                <div className='list-card'>
                  <div className='card-info'>
                    <div className='info-text'>
                      <span className='text-title'>{coupon.title}</span>
                      <span className='text-description'>{coupon.description}</span>
                    </div>
                    <span className='info-expiry'>{formatDate(coupon.expiryDate)}</span>
                  </div>
                  <div className='card-discount'>
                    <span className='discount-value'>
                      {formatDiscountLabel(coupon)}
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* 사용/만료된 쿠폰 (최근 7일) */}
      <div className='coupon-section used'>
        <span className='section-title'>사용/만료된 쿠폰</span>
        <div className='section-list'>
          {usedCoupons.map((coupon) => (
            <div key={coupon.id} className='list-container'>
              <img className='list-bg' src={couponBgGray} alt='' />
              <div className='list-card'>
                <div className='card-info'>
                  <div className='info-text'>
                    <span className='text-title'>{coupon.title}</span>
                    <span className='text-description'>{coupon.description}</span>
                  </div>
                  <span className='info-expiry'>{formatUsedExpiredDate(coupon.expiryDate)}</span>
                </div>
                <div className='card-discount'>
                  <span className='discount-value'>
                    {formatDiscountLabel(coupon)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}
