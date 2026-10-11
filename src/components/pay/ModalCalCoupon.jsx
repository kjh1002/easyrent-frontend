import AppImage from '../_common/AppImage.jsx'
import Skeleton, { SkeletonGroup } from '../_common/Skeleton'
import { useState, useEffect } from 'react'

import couponBg from '@img/benefit/couponBg.svg'
import couponBgOn from '@img/benefit/couponBgOn.svg'
import iconClose from '@img/home/x-close.svg'

import '../../styles/pay/ModalCalCoupon.css'
import { getAvailableCoupons } from '../../js/apis/user/coupon'
import { findBestFeeCoupon } from '../../js/funtions/minFeeRate'

const SKELETON_ROWS = 2

// 날짜 포맷팅 (2026-02-28 -> 2026년 2월 28일)
const formatDate = (dateString) => {
  if (!dateString) return '기한 없음'
  const date = new Date(dateString)
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()
  return `~ ${year}년 ${month}월 ${day}일까지`
}

export default function ModalCalCoupon({ onClose, onSelect, initialSelectedCoupon = null }) {
  const [isClosing, setIsClosing] = useState(false)
  const [coupons, setCoupons] = useState([])
  const [selectedId, setSelectedId] = useState(null)
  const [loading, setLoading] = useState(true)

  // API에서 쿠폰 리스트 조회
  useEffect(() => {
    const fetchCoupons = async () => {
      try {
        setLoading(true)
        const availableCoupons = await getAvailableCoupons()
        setCoupons(availableCoupons)
        
        // 부모에서 전달된 쿠폰이 있으면 그것을 선택, 없으면 가장 좋은 쿠폰 자동 선택
        if (initialSelectedCoupon) {
          const foundCoupon = availableCoupons.find(c => c.id === initialSelectedCoupon.id)
          if (foundCoupon) {
            setSelectedId(foundCoupon.id)
          } else {
            // 부모 쿠폰이 목록에 없으면 최고 쿠폰 선택
            const bestCoupon = findBestFeeCoupon(availableCoupons)
            if (bestCoupon) {
              setSelectedId(bestCoupon.id)
            }
          }
        } else {
          // 부모 쿠폰이 없으면 가장 좋은 쿠폰 자동 선택
          const bestCoupon = findBestFeeCoupon(availableCoupons)
          if (bestCoupon) {
            setSelectedId(bestCoupon.id)
          }
        }
      } catch (error) {
        console.error('쿠폰 조회 실패:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchCoupons()
  }, [initialSelectedCoupon])

  const handleClose = () => {
    setIsClosing(true)
    setTimeout(() => {
      onClose?.()
    }, 300)
  }

  const handleSelect = (couponId) => {
    // 하나의 쿠폰만 선택 가능: 같은 쿠폰 클릭 시 해제, 다른 쿠폰 클릭 시 교체
    setSelectedId(selectedId === couponId ? null : couponId)
  }

  const handleConfirm = async () => {
    const selectedCoupon = coupons.find(c => c.id === selectedId) || null

    // 선택된 쿠폰을 부모 컴포넌트로 전달
    onSelect?.(selectedCoupon)
    handleClose()
  }

  return (
    <>
      <div className={`pay-modalOverlay ${isClosing ? 'closing' : ''}`} onClick={handleClose}></div>
      <div className={`pay-modalCalCoupon ${isClosing ? 'closing' : ''}`}>
        <div className='modalCalCoupon-header'>
          <p className='header-title'>사용 가능한 쿠폰</p>
          <img
            className='header-close'
            src={iconClose}
            alt="닫기"
            onClick={handleClose}
          />
        </div>

        <div className='modalCalCoupon-content'>
          {loading ? (
            // 로딩: 실제 쿠폰 행 구조(배경·할인 원) 그대로, 제목/설명/기간/할인값 자리만 블록
            <SkeletonGroup className='content-couponList modalCalCoupon-skeleton' label='쿠폰을 불러오는 중'>
              {Array.from({ length: SKELETON_ROWS }, (_, index) => (
                <div key={index} className='list-container'>
                  <AppImage className='list-bg' src={couponBg} alt='' />
                  <div className='list-card'>
                    <div className='card-info'>
                      <div className='info-text'>
                        <Skeleton variant='text' className='skeleton-title' />
                        <Skeleton variant='text' className='skeleton-description' />
                      </div>
                      <Skeleton variant='text' className='skeleton-expiry' />
                    </div>
                    <div className='card-discount'>
                      <Skeleton variant='text' className='on-primary skeleton-discount' />
                    </div>
                  </div>
                </div>
              ))}
            </SkeletonGroup>
          ) : (
          <div className='content-couponList'>
            {coupons.length === 0 ? (
              <p className='list-empty'>사용 가능한 쿠폰이 없습니다.</p>
            ) : (
              coupons.map((coupon) => {
                const isSelected = selectedId === coupon.id
                const isOn = coupon.isOn

                return (
                  <div
                    key={coupon.id}
                    className={`list-container ${isSelected ? 'selected' : ''} ${isOn ? 'on' : ''}`}
                    onClick={() => handleSelect(coupon.id)}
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
                          {coupon.discountType === 'FEE_DISCOUNT'
                            ? `${Number(coupon.discount ?? coupon.discountValue ?? 0)}%`
                            : `${Number(coupon.discount ?? coupon.discountValue ?? 0).toLocaleString()}원`}
                        </span>
                      </div>
                    </div>
                  </div>
                )
              })
            )}
          </div>
          )}

          <button className='content-button' onClick={handleConfirm}>사용하기</button>
        </div>
      </div>
    </>
  )
}
