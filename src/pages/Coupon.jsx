import { useState, useEffect } from 'react'
import HeaderSimple from '../components/_common/HeaderSimple'
import Fee from '../components/coupon/Fee'
import CouponList from '../components/coupon/CouponList'
import ToastSuccess from '../components/_common/ToastSuccess'
import { applyCoupon, cancelCoupon, getAvailableCoupons } from '../js/apis/user/coupon'
import { getUserFee } from '../js/apis/user/fee'
import { findBestFeeCoupon } from '../js/funtions/minFeeRate'

import '../styles/coupon/Coupon.css'

export default function Coupon() {
  const [selectedCoupon, setSelectedCoupon] = useState(null)
  const [toastTrigger, setToastTrigger] = useState(0)
  const [baseFeeRate, setBaseFeeRate] = useState(1.95) // 기본값 1.95
  const [isInitialLoad, setIsInitialLoad] = useState(true) // 초기 로드 여부

  useEffect(() => {
    const fetchFee = async () => {
      try {
        const data = await getUserFee()
        setBaseFeeRate(data.feeRate)
      } catch (error) {
        console.error('수수료 조회 실패:', error)
      }
    }
    fetchFee()
  }, [])

  // 초기 로드 시 가장 좋은 쿠폰 자동 선택
  useEffect(() => {
    const autoSelectBestCoupon = async () => {
      if (!isInitialLoad || selectedCoupon) {
        return // 이미 선택된 쿠폰이 있으면 스킵
      }

      try {
        const coupons = await getAvailableCoupons()
        const bestCoupon = findBestFeeCoupon(coupons)

        if (bestCoupon) {
          // 쿠폰 검증 후 자동 선택
          try {
            const result = await applyCoupon(bestCoupon.couponCode, 500000)
            if (result.isValid) {
              setSelectedCoupon(bestCoupon)
              // 초기 자동 선택이므로 토스트는 표시하지 않음
            }
          } catch (error) {
            // 검증 실패 시 자동 선택하지 않음
            console.debug('[Coupon] 최고 쿠폰 자동 선택 실패:', error)
          }
        }
      } catch (error) {
        console.error('[Coupon] 쿠폰 목록 조회 실패:', error)
      } finally {
        setIsInitialLoad(false)
      }
    }

    autoSelectBestCoupon()
  }, [isInitialLoad, selectedCoupon])

  // 수수료율 계산 (하나의 쿠폰만 적용, FEE_DISCOUNT 는 %p 합연산 차감)
  // 예: 1.95% 수수료 + FEE_DISCOUNT 0.5 → 1.95 - 0.5 = 1.45%
  const calculateFinalFeeRate = () => {
    if (!selectedCoupon) return baseFeeRate
    if (selectedCoupon.discountType === 'FEE_DISCOUNT') {
      const discount = Number(selectedCoupon.discount ?? selectedCoupon.discountValue ?? 0)
      return Math.max(0, baseFeeRate - discount)
    }
    return baseFeeRate
  }

  const finalFeeRate = calculateFinalFeeRate()

  const handleCouponSelect = async (coupon) => {
    if (!coupon) {
      // 쿠폰 선택 해제
      if (selectedCoupon) {
        const result = await cancelCoupon(selectedCoupon.id)
        if (result.success) {
          setSelectedCoupon(null)
        }
      }
    } else {
      // 쿠폰 적용
      const result = await applyCoupon(coupon.couponCode, 500000)
      if (result.isValid) {
        setSelectedCoupon(coupon)
        setToastTrigger((prev) => prev + 1)
      }
    }
  }

  return (
    <div className='coupon'>
      <ToastSuccess trigger={toastTrigger} text={'쿠폰이 적용되었습니다'} />
      <HeaderSimple title='쿠폰' />
      <div className='coupon-content'>
        <Fee finalFeeRate={finalFeeRate} />
        <CouponList
          selectedCoupon={selectedCoupon}
          onCouponSelect={handleCouponSelect}
        />
      </div>
    </div>
  )
}
