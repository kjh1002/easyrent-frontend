import { useState, useEffect } from 'react'

import iconClose from '@img/home/x-close.svg'
import cardBg from '@img/benefit/cardBg.svg'
import iconCheckCircle from '@img/signUp/check-circle.svg'
import iconCheckCircleBlue from '@img/signUp/check-circle-blue.svg'

import { formatToKoreanWon, formatNumberWithComma, formatFeePercent } from '../../js/funtions/format/currency'
import { getUserFee } from '../../js/apis/user/fee'
import { getAvailableCoupons } from '../../js/apis/user/coupon'
import useAnimatedNumber from '../../js/hooks/useAnimatedNumber'

import '../../styles/pay/ModalCalFee.css'
import ModalCalCoupon from './ModalCalCoupon'
import { calcPaymentFee } from '../../js/funtions/paymentFee'

const MAX_VALUE = 450000000000 // 4500억
const DEFAULT_FEE_RATE = 0.029 // 기본 수수료율 2.9%

export default function ModalCalFee({ onClose }) {
  const [isClosing, setIsClosing] = useState(false)
  const [rent, setRent] = useState('')
  const [hasManagementFee, setHasManagementFee] = useState(false)
  const [showManagementFee, setShowManagementFee] = useState(false)
  const [managementFee, setManagementFee] = useState('')
  const [showCouponModal, setShowCouponModal] = useState(false)
  const [feeRate, setFeeRate] = useState(DEFAULT_FEE_RATE)
  const [selectedCoupon, setSelectedCoupon] = useState(null)
  const [isInitialLoad, setIsInitialLoad] = useState(true)

  // 가장 좋은 쿠폰 찾기 (FEE_DISCOUNT 중 가장 큰 할인)
  const findBestCoupon = (coupons) => {
    if (!Array.isArray(coupons) || coupons.length === 0) return null

    const feeDiscountCoupons = coupons.filter((c) => c.discountType === 'FEE_DISCOUNT')
    if (feeDiscountCoupons.length === 0) return null

    return feeDiscountCoupons.reduce((best, current) => {
      const bestDiscount = Number(best.discount ?? best.discountValue ?? 0)
      const currentDiscount = Number(current.discount ?? current.discountValue ?? 0)
      return currentDiscount > bestDiscount ? current : best
    })
  }

  // 수수료 조회 API 호출
  const fetchFeeRate = async (coupon = null) => {
    try {
      const data = await getUserFee()
      // getUserFee()가 퍼센트 값(2.9)을 반환하므로 소수점(0.029)으로 변환
      const baseRatePercent = data?.feeRate ?? 2.9
      const baseRate = baseRatePercent / 100 // 2.9% → 0.029
      
      // 쿠폰이 전달되면 해당 쿠폰으로 계산, 없으면 selectedCoupon 사용
      const couponToUse = coupon ?? selectedCoupon
      
      if (couponToUse && couponToUse.discountType === 'FEE_DISCOUNT') {
        // FEE_DISCOUNT 는 %p 합연산 차감 (소수점 비율 단위로)
        const discount = Number(couponToUse.discount ?? couponToUse.discountValue ?? 0)
        setFeeRate(Math.max(0, baseRate - discount / 100))
      } else {
        setFeeRate(baseRate)
      }
    } catch (error) {
      console.error('수수료 조회 실패:', error)
      setFeeRate(DEFAULT_FEE_RATE)
    }
  }

  // 초기 로드 시 최고 쿠폰 자동 선택
  useEffect(() => {
    const autoSelectBestCoupon = async () => {
      if (!isInitialLoad) {
        return
      }

      try {
        const coupons = await getAvailableCoupons()
        const bestCoupon = findBestCoupon(coupons)

        if (bestCoupon) {
          setSelectedCoupon(bestCoupon)
          await fetchFeeRate(bestCoupon)
        } else {
          await fetchFeeRate()
        }
      } catch (error) {
        console.error('[ModalCalFee] 쿠폰 목록 조회 실패:', error)
        await fetchFeeRate()
      } finally {
        setIsInitialLoad(false)
      }
    }

    autoSelectBestCoupon()
  }, [])

  // 선택된 쿠폰 변경 시 수수료 재계산
  useEffect(() => {
    if (!isInitialLoad) {
      fetchFeeRate()
    }
  }, [selectedCoupon])

  useEffect(() => {
    if (hasManagementFee) {
      setShowManagementFee(true)
    }
  }, [hasManagementFee])

  // 쿠폰 선택 핸들러
  const handleCouponSelect = async (coupon) => {
    setSelectedCoupon(coupon)
    setShowCouponModal(false)
    // 쿠폰 선택 시 즉시 수수료 재계산
    await fetchFeeRate(coupon)
  }

  // 쿠폰 모달 닫힐 때
  const handleCouponModalClose = () => {
    setShowCouponModal(false)
  }

  const handleClose = () => {
    setIsClosing(true)
    setTimeout(() => {
      onClose?.()
    }, 300)
  }

  const handleManagementFeeToggle = () => {
    if (hasManagementFee) {
      setHasManagementFee(false)
      setTimeout(() => {
        setShowManagementFee(false)
        setManagementFee('')
      }, 300)
    } else {
      setHasManagementFee(true)
    }
  }

  const handleRentChange = (e) => {
    const rawValue = e.target.value.replace(/,/g, '')
    const numValue = parseInt(rawValue, 10) || 0
    if (numValue > MAX_VALUE) return
    const formatted = formatNumberWithComma(e.target.value)
    setRent(formatted)
  }

  const handleManagementFeeChange = (e) => {
    const rawValue = e.target.value.replace(/,/g, '')
    const numValue = parseInt(rawValue, 10) || 0
    if (numValue > MAX_VALUE) return
    const formatted = formatNumberWithComma(e.target.value)
    setManagementFee(formatted)
  }

  // 계산 로직
  const rentNumber = parseInt(rent.replace(/,/g, ''), 10) || 0
  const managementFeeNumber = parseInt(managementFee.replace(/,/g, ''), 10) || 0
  const subtotal = rentNumber + managementFeeNumber
  const baseFeeRate = DEFAULT_FEE_RATE // 기본 수수료율
  // 결제 화면과 같은 계산(일반정산 기준, 수수료·부가세 각각 반올림)
  const baseFee = calcPaymentFee({ rent: subtotal, feeRate: baseFeeRate * 100 }).fee // 기본 수수료
  const { fee, vat } = calcPaymentFee({ rent: subtotal, feeRate: feeRate * 100 }) // 할인된 수수료·부가세
  const discountAmount = baseFee - fee // 할인 금액
  const total = subtotal + fee + vat
  const feePercentValue = feeRate * 100
  const animatedFeePercent = useAnimatedNumber(feePercentValue, 300, 2)
  const feePercent = formatFeePercent(animatedFeePercent)

  return (
    <>
      {showCouponModal && <ModalCalCoupon onClose={handleCouponModalClose} onSelect={handleCouponSelect} initialSelectedCoupon={selectedCoupon} />}
      <div className={`pay-modalBg ${isClosing ? 'closing' : ''}`} onClick={handleClose}></div>
      <div className={`pay-modalCalFee ${isClosing ? 'closing' : ''}`}>
        <div className='modalCalFee-header'>
          <p className='header-title'>수수료 계산해보기</p>
          <img
            className='header-close'
            src={iconClose}
            alt="닫기"
            onClick={handleClose}
          />
        </div>
        <div className='modalCalFee-content'>

          <div className='content-fee'>
            <img className='fee-bg' src={cardBg} alt="" />
            <div className='fee-container'>
              <div className='container-text'>
                <p className='text-title'>현재 나의 수수료</p>
                <p className='text-value'>{feePercent}%</p>
              </div>
              <div className='container-button' onClick={() => setShowCouponModal(true)}>
                <p className='button-text'>쿠폰 사용</p>
              </div>
            </div>
          </div>

          <div className='content-inputGroup'>
            <div className='inputGroup-input'>
              <div className='input-title'>
                <p className='title-text'>월세 금액</p>
              </div>
              <div className={`input-container ${rent ? 'has-value' : ''}`}>
                <input
                  type='text'
                  inputMode='numeric'
                  className='input-field'
                  placeholder='숫자만 입력'
                  value={rent}
                  onChange={handleRentChange}
                />
              </div>
              <p className='input-description'>{formatToKoreanWon(rent)}</p>
            </div>

            <div className='inputGroup-input'>
              <div className='input-title'>
                <p className='title-text'>매월 납부하는 고정 관리비</p>
                <div className='title-select' onClick={handleManagementFeeToggle} style={{ cursor: 'pointer' }}>
                  <p className='select-text'>있어요</p>
                  <img className='select-image' src={hasManagementFee ? iconCheckCircleBlue : iconCheckCircle} alt="" />
                </div>
              </div>
              <div className={`input-managementFee ${hasManagementFee ? 'fade-in' : 'fade-out'}`} style={{ display: showManagementFee ? 'block' : 'none' }}>
                <div className={`input-container ${managementFee ? 'has-value' : ''}`}>
                  <input
                    type='text'
                    inputMode='numeric'
                    className='input-field'
                    placeholder='숫자만 입력'
                    value={managementFee}
                    onChange={handleManagementFeeChange}
                  />
                </div>
                <p className='input-description'>{formatToKoreanWon(managementFee)}</p>
              </div>
            </div>
          </div>
        </div>

        <div className='modalCalFee-result'>
          <p className={`result-title ${rentNumber > 0 ? 'active' : ''}`}>예상 결제 정보</p>
          <div className='result-amount'>
            <div className='amount-container'>
              <p className='container-name'>월세</p>
              <p className='container-value'>{rentNumber > 0 ? `${formatNumberWithComma(String(rentNumber))}원` : '-'}</p>
            </div>
            <div className='amount-container'>
              <p className='container-name'>관리비</p>
              <p className='container-value'>{managementFeeNumber > 0 ? `${formatNumberWithComma(String(managementFeeNumber))}원` : '-'}</p>
            </div>
            <hr className='amount-divider' />
            <div className='amount-container'>
              <p className='container-name'>소계</p>
              <p className='container-value'>{subtotal > 0 ? `${formatNumberWithComma(String(subtotal))}원` : '-'}</p>
            </div>
            <div className='amount-container'>
              <p className='container-name'>수수료</p>
              <p className='container-value highlight'>
                {subtotal > 0 ? `+${formatNumberWithComma(String(fee))}원` : '-'}
              </p>
            </div>
            <div className='amount-container'>
              <p className='container-name'>부가세(10%)</p>
              <p className='container-value'>{subtotal > 0 ? `+${formatNumberWithComma(String(vat))}원` : '-'}</p>
            </div>
            <hr className='amount-divider' />
            <div className='amount-container active'>
              <p className='container-name'>최종 결제 금액</p>
              <p className='container-value highlight'>{total > 0 ? `${formatNumberWithComma(String(total))}원` : '-'}</p>
            </div>
          </div>
          <button className='result-button' onClick={handleClose}>확인</button>
        </div>
      </div>
    </>
  )
}
