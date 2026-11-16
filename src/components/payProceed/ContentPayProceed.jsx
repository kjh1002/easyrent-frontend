import { useState, useEffect, useRef, useLayoutEffect } from 'react'
import { useParams } from 'react-router'

import ContentPayProceedSkeleton from './ContentPayProceedSkeleton'
import iconXGray from '@img/pay/iconXGray.svg'
import iconQGreen from '@img/pay/iconQGreen.svg'

import { getPaymentProceed } from '../../js/apis/contracts/contracts'
import useAnimatedNumber from '../../js/hooks/useAnimatedNumber'
import { formatFeePercent } from '../../js/funtions/format/currency'
import '../../styles/payProceed/ContentPayProceed.css'
import usePreSettlementEnabled from '../../js/hooks/usePreSettlementEnabled'
import { calcPaymentFee } from '../../js/funtions/paymentFee'

export default function ContentPayProceed({ onShowToast, onTotalAmountChange, onUsedPointsChange, paymentInfo, onPaymentInfoChange, onOpenCouponModal, onRefreshReady, onLoadError, onPendingContract }) {
  const { id: contractId } = useParams()
  const [usedPoints, setUsedPoints] = useState(0)
  const [pointInput, setPointInput] = useState('')

  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false)
  const [infoModalRect, setInfoModalRect] = useState({ left: 0 })
  const feeRowRef = useRef(null)
  const infoIconRef = useRef(null)
  const infoValueRef = useRef(null)
  const infoModalRef = useRef(null)

  // 모달을 물음표 아이콘의 가로 중앙 기준으로 위치시킴 (CSS의 translateX(-50%)와 함께 중앙 정렬)
  useLayoutEffect(() => {
    if (!isInfoModalOpen) return
    const row = feeRowRef.current
    const icon = infoIconRef.current
    if (!row || !icon) return

    const rowRect = row.getBoundingClientRect()
    const iconRect = icon.getBoundingClientRect()
    const iconCenter = iconRect.left + iconRect.width / 2 - rowRect.left
    setInfoModalRect({ left: iconCenter })
  }, [isInfoModalOpen])

  // 바깥 클릭 시 모달 닫기
  useEffect(() => {
    if (!isInfoModalOpen) return
    const handleClickOutside = (e) => {
      if (infoIconRef.current?.contains(e.target)) return
      if (infoModalRef.current?.contains(e.target)) return
      setIsInfoModalOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isInfoModalOpen])

  useEffect(() => {
    onUsedPointsChange?.(usedPoints)
  }, [usedPoints, onUsedPointsChange])

  const fetchPaymentInfo = async () => {
    try {
      const data = await getPaymentProceed(contractId)
      if (data.status === 'DRAFT' || data.status === 'REVIEW_PENDING' || data.status === 'CANCELLED') {
        onPendingContract?.()
        return
      }
      onPaymentInfoChange?.(data)
    } catch (err) {
      console.error('결제 정보 조회 실패:', err)
      onLoadError?.(err)
    }
  }

  useEffect(() => {
    fetchPaymentInfo()
  }, [contractId])

  useEffect(() => {
    onRefreshReady?.(fetchPaymentInfo)
  }, [])

  const formatNumber = (num) => {
    return num?.toLocaleString('ko-KR') ?? '0'
  }

  // 결제 정보 로딩 중 여부 (훅 호출이 모두 끝난 뒤 스켈레톤으로 대체)
  const loading = !paymentInfo

  const recipient = paymentInfo?.recipient ?? {}
  const schedule = paymentInfo?.schedule ?? {}
  const amount = paymentInfo?.amount ?? {}
  const benefits = paymentInfo?.benefits ?? {}
  const preSettlementEnabled = usePreSettlementEnabled()
  const preSettlement = paymentInfo?.preSettlement ?? {}
  const isPreSettlement = !!preSettlement.applicable
  const scheduleTypeText = schedule.type === 'auto' ? '자동 결제' : '일회성 결제'

  const { subtotal, fee, preSettlementFee, feeTotal } = calcPaymentFee({ ...amount, preSettlement })
  const totalAmount = subtotal + feeTotal - usedPoints
  const animatedTotalAmount = useAnimatedNumber(totalAmount, 400)

  useEffect(() => {
    onTotalAmountChange?.(totalAmount)
  }, [totalAmount, onTotalAmountChange])

  // 포인트: 보유 1,000P 이상일 때만, 부가세 포함 수수료 합계 한도 내에서 1P = 1원 (백엔드 MIN_POINT_BALANCE)
  const MIN_POINT_BALANCE = 1000
  const canUsePoints = (benefits.availablePoints ?? 0) >= MIN_POINT_BALANCE
  const maxUsablePoints = canUsePoints ? Math.min(benefits.availablePoints ?? 0, feeTotal) : 0

  const isAllPointsUsed = maxUsablePoints > 0 && Number(pointInput) === maxUsablePoints

  // 쿠폰 적용 등으로 수수료 한도가 줄면, 기존 사용 포인트를 한도 내로 재조정
  useEffect(() => {
    if (usedPoints <= maxUsablePoints) return
    if (maxUsablePoints <= 0) {
      setUsedPoints(0)
      setPointInput('')
      return
    }
    setUsedPoints(maxUsablePoints)
    setPointInput(String(maxUsablePoints))
  }, [maxUsablePoints])

  const handleUseAllPoints = () => {
    if (!canUsePoints) {
      onShowToast?.()
      return
    }
    if (maxUsablePoints <= 0) return
    setUsedPoints(maxUsablePoints)
    setPointInput(String(maxUsablePoints))
  }

  const handleClearPoints = () => {
    setUsedPoints(0)
    setPointInput('')
  }

  const handlePointInputChange = (e) => {
    // 숫자만 추출
    let digits = e.target.value.replace(/[^0-9]/g, '')
    // 콤마만 지운 경우(숫자 변화 없음) 백스페이스로 숫자 한 자리 삭제 처리
    if (digits === pointInput) {
      digits = digits.slice(0, -1)
    }
    if (!digits) {
      setPointInput('')
      return
    }
    // 보유 포인트, 수수료 한도 이하로만 입력 가능
    setPointInput(String(Math.min(Number(digits), maxUsablePoints)))
  }

  const handlePointInputBlur = () => {
    const value = Number(pointInput)
    if (!value) {
      setUsedPoints(0)
      setPointInput('')
      return
    }
    if (!canUsePoints) {
      onShowToast?.()
      setUsedPoints(0)
      setPointInput('')
      return
    }
    const usable = Math.min(value, maxUsablePoints)
    setUsedPoints(usable)
    setPointInput(String(usable))
  }

  // 로딩 중: 실제 마크업을 그대로 따르는 스켈레톤 (라우트 셸과 같은 컴포넌트)
  if (loading) return <ContentPayProceedSkeleton />

  return (
    <div className='payProceed-content'>
      <div className='content-header'>
        <p className='header-title'>결제 정보를 확인해주세요</p>
        <p className='header-desciption'>{scheduleTypeText}가 진행됩니다</p>
      </div>

      <div className='content-infoGroup'>

        <div className='infoGroup-info'>
          <div className='info-title'>
            <p className='title-text'>수취인 정보</p>
          </div>
          <div className='info-contentGroup'>
            <div className='info-content'>
              <p className='info-name'>이름</p>
              <p className='info-value'>{recipient.name}</p>
            </div>
            <div className='info-content'>
              <p className='info-name'>은행</p>
              <p className='info-value'>{recipient.bankName}</p>
            </div>
            <div className='info-content'>
              <p className='info-name'>계좌번호</p>
              <p className='info-value'>{recipient.accountNumber}</p>
            </div>
          </div>
        </div>

        <div className='infoGroup-info'>
          <div className='info-title'>
            <p className='title-text'>결제 일정</p>
            {isPreSettlement && (
              <div className='title-badge'>
                <p className='badge-text'>선정산 서비스</p>
              </div>
            )}
          </div>
          <div className='info-contentGroup'>
            <div className='info-content'>
              <p className='info-name'>결제 유형</p>
              <p className='info-value'>{scheduleTypeText}</p>
            </div>
            <div className='info-content'>
              <p className='info-name'>결제일</p>
              <p className='info-value'>{schedule.paymentDate}</p>
            </div>
            <div className='info-content'>
              <p className='info-name'>송금일</p>
              <p className='info-value highlight'>{schedule.transferDate}</p>
            </div>
          </div>
          {isPreSettlement && (
            <div className='info-footer'>
              <p className='footer-text'>선택하신 납부일 당일에 임대인 계좌로 송금돼요</p>
              <p className='footer-text highlight'>결제 당일·주말·공휴일·연휴도 가능해요</p>
            </div>
          )}
        </div>

        <div className='infoGroup-info'>
          <div className='info-title'>
            <p className='title-text'>쿠폰</p>{/* [포인트 종료 2026-10] 쿠폰/포인트 → 쿠폰 */}
          </div>
          <div className='info-buttonGroup'>
            <div className='buttonGroup-container'>
              <div className='buttonGroup-text'>
                <p className='text-title'>쿠폰</p>
              </div>
              <div className='buttonGroup-content'>
                <div className='content-inputWrap'>
                  <div className={`content-input content-input--coupon${benefits.appliedCoupon ? ' has-value' : ' is-placeholder'}`}>
                    {benefits.appliedCoupon?.couponName ?? '쿠폰 선택하기'}
                  </div>
                </div>
                <button className='content-button' onClick={onOpenCouponModal}>
                  {benefits.appliedCoupon ? '쿠폰 변경' : '쿠폰 적용'}
                </button>
              </div>
            </div>

            {/* [포인트 종료 2026-10] 포인트 사용 입력 — usedPoints 는 0 으로 고정된다
            <div className='buttonGroup-container'>
              <div className='buttonGroup-text'>
                <p className='text-title'>포인트</p>
                <p className='text-value'>보유: {formatNumber(benefits.availablePoints)}p</p>
              </div>
              <div className='buttonGroup-content'>
                <div className='content-inputWrap' onClick={canUsePoints ? undefined : () => onShowToast?.()}>
                  <input className={`content-input${pointInput ? ' has-value' : ''}`} type="text" inputMode="numeric" name="" id="" placeholder='직접 입력하기' value={pointInput ? `${formatNumber(Number(pointInput))}` : ''} onChange={handlePointInputChange} onBlur={handlePointInputBlur} disabled={!canUsePoints} />
                  {pointInput && (
                    <>
                      <span className='input-suffix'>P</span>
                      <img className='input-clear' src={iconXGray} alt='포인트 사용 취소' onClick={handleClearPoints} />
                    </>
                  )}
                </div>
                <button className={`content-button${isAllPointsUsed ? ' active' : ''}`} onClick={handleUseAllPoints} disabled={isAllPointsUsed}>
                  전액 사용
                </button>
              </div>
            </div>
            */}
          </div>
        </div>

        <div className='infoGroup-info'>
          <div className='info-title'>
            <p className='title-text'>결제 금액</p>
          </div>
          <div className='info-contentGroup'>
            <div className='info-content'>
              <p className='info-name'>월세 금액</p>
              <p className='info-value'>{formatNumber(amount.rent)}원</p>
            </div>
            {amount.managementFee != null && (
              <div className='info-content'>
                <p className='info-name'>관리비</p>
                <p className='info-value'>{formatNumber(amount.managementFee)}원</p>
              </div>
            )}
            <hr className='info-divider' />
            <div className='info-content'>
              <p className='info-name'>수수료({formatFeePercent(amount.feeRate)}%)</p>
              <p className='info-value'>{formatNumber(fee)}원</p>
            </div>
            {isPreSettlement && (
              <div className='info-content green' ref={feeRowRef}>
                <div className='content-title'>
                  <p className='info-name'>선정산 수수료(+{formatFeePercent(preSettlement.feeRate)}%)</p>
                  <img
                    className='info-icon'
                    src={iconQGreen}
                    alt='선정산 수수료 안내'
                    ref={infoIconRef}
                    onClick={() => setIsInfoModalOpen((prev) => !prev)}
                  />
                </div>
                <p className='info-value' ref={infoValueRef}>{formatNumber(preSettlementFee)}원</p>

                {isInfoModalOpen && (
                  <div
                    className='payProceed-infoModal'
                    ref={infoModalRef}
                    style={{ left: `${infoModalRect.left}px` }}
                  >
                    <p className='infoModal-title'>선정산 수수료는 이럴 때 부과해요</p>
                    <div className='infoModal-content'>
                      <p className='content-text'>- 결제 당일 임대인 계좌로 당일 송금되는 경우</p>
                      <p className='content-text'>- 주말·공휴일·연휴가 끼어 결제 다음 날부터 납부일까지 은행 영업일이 없는 경우</p>
                    </div>
                  </div>
                )}
              </div>
            )}
            <div className='info-badge'>
              <div className='badge-name'>수수료 합계(부가세 10% 포함)</div>
              <p className='badge-value'>{formatNumber(feeTotal)}원</p>
            </div>
          </div>

          <div className='info-total'>
            <p className='total-name'>총 결제 금액</p>
            <p className='total-value'>{formatNumber(animatedTotalAmount)}원</p>
          </div>
        </div>
      </div>

      <div className='content-footer'>
        {paymentInfo?.paymentBlocked && (
          <p className='footer-text' role='alert'>납부일 당일이거나 납부일까지 은행 영업일이 없어 지금은 결제할 수 없어요. 납부일 전 영업일까지 결제해 주세요.</p>
        )}
        {preSettlementEnabled && (
          <>
            <p className='footer-text'>선정산 서비스를 통해 주말·공휴일·연휴에도 당일 결제·당일 송금이 가능합니다.</p>
            <p className='footer-text'>선정산 수수료 +1.0%가 포함되며, 결제 진행 중 선정산 서비스 적용 시간이 되면, 기존 결제가 자동 취소되고 재결제가 진행됩니다.</p>
          </>
        )}
      </div>
    </div>
  )
}
