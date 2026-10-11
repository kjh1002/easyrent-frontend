import React, { useState, useRef, useEffect } from 'react'
import { useNavigate, useParams, useLocation } from 'react-router-dom'
import HeaderSimple from '../components/_common/HeaderSimple'

import '../styles/payProceed/PayProceed.css'
import ContentPayProceed from '../components/payProceed/ContentPayProceed'
import FooterPayProceed from '../components/payProceed/FooterPayProceed'
import NavigatorPayProceed from '../components/payProceed/NavigatorPayProceed'
import ToastFail from '../components/_common/ToastFail'
import ModalCoupon from '../components/payProceed/ModalCoupon'
import { findBestFeeCoupon, getMinFeeRateCouponIdFromStorage, refreshMinFeeRate } from '../js/funtions/minFeeRate'
import { applyCoupon } from '../js/apis/user/coupon'

export default function PayProceed() {
  const POINT_TOAST_TEXT = '포인트는 1,000P 이상 보유했을 때 사용할 수 있어요.'

  const navigate = useNavigate()
  const { id } = useParams()
  const location = useLocation()
  // payDetail(계약 상세)에서 진입한 경우에만 뒤로가기를 payDetail 경로로, 그 외에는 홈(/)으로
  const backUrl = location.state?.from ?? '/'
  const [toastTrigger, setToastTrigger] = useState(0)
  const [toastText, setToastText] = useState(POINT_TOAST_TEXT)

  // 인자 없으면 기존 포인트 부족 문구로 토스트 표시
  const showToast = (text = POINT_TOAST_TEXT) => {
    setToastText(text)
    setToastTrigger(prev => prev + 1)
  }
  const [isAgreed, setIsAgreed] = useState(false)
  const [totalAmount, setTotalAmount] = useState(0)
  const [usedPoints, setUsedPoints] = useState(0)
  const [paymentInfo, setPaymentInfo] = useState(null)
  const [isCouponModalOpen, setIsCouponModalOpen] = useState(false)
  const [loadError, setLoadError] = useState(null)
  const [hasAutoAppliedCoupon, setHasAutoAppliedCoupon] = useState(false)
  const refreshPaymentInfoRef = useRef(null)

  const handleCouponSelect = (coupon) => {
    if (!paymentInfo) return
    const baseFeeRate = paymentInfo.amount?.baseFeeRate ?? 2.9
    // 쿠폰 미사용이면 계약 할인율을 비율 적용한 요율로 복귀 (백엔드 PaymentService.prepare 와 동일)
    const contractDiscountRate = Number(paymentInfo.amount?.discountRate ?? 0)
    let newFeeRate = Math.max(0, baseFeeRate * (1 - contractDiscountRate / 100))

    if (coupon?.discountType === 'FEE_DISCOUNT') {
      // FEE_DISCOUNT 는 %p 합연산 차감
      const discount = Number(coupon.discountValue ?? coupon.discount ?? 0)
      newFeeRate = Math.max(0, baseFeeRate - discount)
    }

    setPaymentInfo(prev => ({
      ...prev,
      amount: { ...prev.amount, feeRate: newFeeRate },
      benefits: { ...prev.benefits, appliedCoupon: coupon ?? null },
    }))
    setIsCouponModalOpen(false)
  }

  useEffect(() => {
    if (hasAutoAppliedCoupon || !paymentInfo) return
    if (paymentInfo.benefits?.appliedCoupon) {
      setHasAutoAppliedCoupon(true)
      return
    }

    const availableCoupons = paymentInfo.benefits?.coupons ?? []
    const subtotal = (paymentInfo.amount?.rent ?? 0) + (paymentInfo.amount?.managementFee ?? 0)

    const autoApply = async () => {
      // 1) 세션 캐시의 couponId 우선 시도 — 결제 가능 목록에 존재해야 함
      const sessionCouponId = getMinFeeRateCouponIdFromStorage()
      let candidate = sessionCouponId != null
        ? availableCoupons.find(c => c.id === sessionCouponId)
        : null

      // 2) 세션 쿠폰이 목록에 없으면 stale — 캐시 갱신 후 fallback
      if (sessionCouponId != null && !candidate) {
        refreshMinFeeRate().catch(() => {})
      }
      if (!candidate) {
        candidate = findBestFeeCoupon(availableCoupons)
      }
      if (!candidate) {
        setHasAutoAppliedCoupon(true)
        return
      }

      // 3) 백엔드 validate 로 유효성 최종 확인 (만료/사용/최소금액 등)
      try {
        const result = await applyCoupon(candidate.couponCode, subtotal || 0)
        if (result?.isValid) {
          handleCouponSelect(candidate)
        } else {
          // 검증 실패 → 캐시 갱신, 자동 적용 보류 (사용자가 모달에서 직접 선택)
          refreshMinFeeRate().catch(() => {})
        }
      } catch (e) {
        if (import.meta.env.DEV) {
          console.debug('[PayProceed] 쿠폰 자동 적용 검증 실패:', e)
        }
      } finally {
        setHasAutoAppliedCoupon(true)
      }
    }

    autoApply()
  }, [paymentInfo, hasAutoAppliedCoupon])

  const handleLoadError = (error) => {
    setLoadError(error)
  }

  const handlePendingContract = () => {
    navigate(`/pay/contract/detail/${id}`, { replace: true })
  }

  if (loadError) {
    return (
      <div className='payProceed'>
        <HeaderSimple url={backUrl} />
        <div style={{ padding: '40px 20px', textAlign: 'center' }}>
          <p style={{ fontSize: '16px', color: '#666' }}>결제 정보를 불러올 수 없습니다.</p>
          <button onClick={() => navigate('/', { replace: true })} style={{ marginTop: '20px', padding: '12px 24px', background: 'var(--color-primary)', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '14px', cursor: 'pointer' }}>
            홈으로 돌아가기
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className='payProceed'>
      <ToastFail trigger={toastTrigger} text={toastText} />
      <ModalCoupon
        isOpen={isCouponModalOpen}
        onClose={() => setIsCouponModalOpen(false)}
        onSelect={handleCouponSelect}
        coupons={paymentInfo?.benefits?.coupons ?? []}
        initialSelectedCoupon={paymentInfo?.benefits?.appliedCoupon ?? null}
      />
      <HeaderSimple url={backUrl} />
      <ContentPayProceed
        onShowToast={showToast}
        onTotalAmountChange={setTotalAmount}
        onUsedPointsChange={setUsedPoints}
        paymentInfo={paymentInfo}
        onPaymentInfoChange={setPaymentInfo}
        onOpenCouponModal={() => setIsCouponModalOpen(true)}
        onRefreshReady={(fn) => { refreshPaymentInfoRef.current = fn }}
        onLoadError={handleLoadError}
        onPendingContract={handlePendingContract}
      />
      <FooterPayProceed isAgreed={isAgreed} onToggleAgree={() => setIsAgreed(prev => !prev)} />
      <NavigatorPayProceed
        isActive={isAgreed}
        totalAmount={totalAmount}
        paymentInfo={paymentInfo}
        contractId={id}
        usedPoints={usedPoints}
        onShowToast={showToast}
      />
    </div>
  )
}
