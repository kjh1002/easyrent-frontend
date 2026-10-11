import { useState, useEffect, useRef } from 'react'

import couponBg from '@img/benefit/couponBg.svg'
import couponBgOn from '@img/benefit/couponBgOn.svg'
import iconClose from '@img/home/x-close.svg'

import '../../styles/payProceed/ModalCoupon.css'

// 날짜 포맷팅 (2026-02-28T... -> 2026년 2월 28일)
const formatDate = (dateString) => {
  if (!dateString) return '기한 없음'
  const date = new Date(dateString)
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()
  return `~ ${year}년 ${month}월 ${day}일까지`
}

// 할인율 표시 포맷팅
const formatDiscount = (coupon) => {
  if (coupon.discountType === 'FEE_DISCOUNT') {
    return `${Number(coupon.discountValue ?? coupon.discount ?? 0)}%p`
  }
  return `-${Number(coupon.discountValue ?? coupon.discount ?? 0).toLocaleString()}원`
}

export default function ModalCoupon({ isOpen, onClose, onSelect, coupons = [], initialSelectedCoupon = null }) {
  const [isClosing, setIsClosing] = useState(false)
  const [selectedId, setSelectedId] = useState(null)

  useEffect(() => {
    if (isOpen) {
      setIsClosing(false)
      setSelectedId(initialSelectedCoupon?.id ?? null)
    }
  }, [isOpen, initialSelectedCoupon])

  const handleClose = () => {
    setIsClosing(true)
    setTimeout(() => {
      onClose?.()
    }, 300)
  }

  if (!isOpen) return null

  // 이전(적용된) 쿠폰과 비교해 변동이 있는지 여부
  const initialId = initialSelectedCoupon?.id ?? null
  const isChanged = selectedId !== initialId

  const handleCouponClick = (id) => {
    setSelectedId(prev => (prev === id ? null : id))
  }

  const handleApply = () => {
    const selected = coupons.find(c => c.id === selectedId)
    onSelect?.(selected ?? null)
  }

  return (
    <>
      <div className={`payProceed-modalBg ${isClosing ? 'closing' : ''}`} onClick={handleClose}></div>
      <div className={`payProceed-modalCoupon ${isClosing ? 'closing' : ''}`}>
        <div className='modalCoupon-header'>
          <p className='header-title'>쿠폰</p>
          <img
            className='header-close'
            src={iconClose}
            alt="닫기"
            onClick={handleClose}
          />
        </div>

        <div className='modalCoupon-couponList'>
          {coupons.length === 0 ? (
            <p style={{ textAlign: 'center', padding: '20px', color: '#999' }}>
              사용 가능한 쿠폰이 없습니다
            </p>
          ) : (
            coupons.map((coupon) => (
              <div
                key={coupon.id}
                className={`list-container ${selectedId === coupon.id ? 'selected' : ''}`}
                onClick={() => handleCouponClick(coupon.id)}
              >
                <img className='list-bg' src={selectedId === coupon.id ? couponBgOn : couponBg} alt='' />
                <div className='list-card'>
                  <div className='card-info'>
                    <div className='info-text'>
                      <span className='text-title'>{coupon.couponName}</span>
                      <span className='text-description'>{coupon.couponName}</span>
                    </div>
                    <span className='info-expiry'>{formatDate(coupon.validUntil)}</span>
                  </div>
                  <div className='card-discount'>
                    <span className='discount-value'>{formatDiscount(coupon)}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className='modalCoupon-button'>
          <button
            className={`button-confirm ${isChanged ? 'active' : ''}`}
            disabled={!isChanged}
            onClick={handleApply}
          >
            적용하기
          </button>
        </div>
      </div>
    </>
  )
}
