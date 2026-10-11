import { useState, useEffect } from 'react'
import HeaderSimple from '../components/_common/HeaderSimple'
import Fee from '../components/coupon/Fee'
import CouponList from '../components/coupon/CouponList'
import { getAvailableCoupons } from '../js/apis/user/coupon'
import { getUserFee } from '../js/apis/user/fee'
import { findBestFeeCoupon } from '../js/funtions/minFeeRate'

import '../styles/coupon/Coupon.css'

export default function Coupon() {
  const [selectedCoupon, setSelectedCoupon] = useState(null)
  const [baseFeeRate, setBaseFeeRate] = useState(2.9) // 기본값 2.9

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

  // 가장 좋은 쿠폰은 자동 적용되므로, 적용된 쿠폰만 표시용으로 조회
  useEffect(() => {
    const fetchBestCoupon = async () => {
      try {
        const coupons = await getAvailableCoupons()
        const bestCoupon = findBestFeeCoupon(coupons)
        if (bestCoupon) {
          setSelectedCoupon(bestCoupon)
        }
      } catch (error) {
        console.error('[Coupon] 쿠폰 목록 조회 실패:', error)
      }
    }

    fetchBestCoupon()
  }, [])

  // 수수료율 계산 (자동 적용된 쿠폰 기준, FEE_DISCOUNT 는 %p 합연산 차감)
  // 예: 2.9% 수수료 + FEE_DISCOUNT 0.5 → 2.9 - 0.5 = 2.4%
  const calculateFinalFeeRate = () => {
    if (!selectedCoupon) return baseFeeRate
    if (selectedCoupon.discountType === 'FEE_DISCOUNT') {
      const discount = Number(selectedCoupon.discount ?? selectedCoupon.discountValue ?? 0)
      return Math.max(0, baseFeeRate - discount)
    }
    return baseFeeRate
  }

  const finalFeeRate = calculateFinalFeeRate()

  return (
    <div className='coupon'>
      <HeaderSimple title='쿠폰' />
      <div className='coupon-content'>
        <Fee finalFeeRate={finalFeeRate} hasCoupon={!!selectedCoupon} />
        <CouponList selectedCoupon={selectedCoupon} />
      </div>
    </div>
  )
}
