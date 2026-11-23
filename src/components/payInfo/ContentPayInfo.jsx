import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

import { getContractPayInfo } from '../../js/apis/contract'
import { getLastPaymentDateByContractId } from '../../js/apis/contracts/pay'
import { getAvailableCoupons } from '../../js/apis/user/coupon'
import { getUserFee } from '../../js/apis/user/fee'
import { findBestFeeCoupon } from '../../js/funtions/minFeeRate'

import iconHouse from '@img/home/house-icon.svg'
import iconStore from '@img/home/building-icon.svg'
import arrowWhite from '@img/pay/arrowWhite.svg'
import iconCheckBlue from '@img/pay/iconCheckBlue.svg'

import ModalCoupon from '../payProceed/ModalCoupon'
import ContentPayInfoSkeleton from './ContentPayInfoSkeleton'

import '../../styles/payInfo/ContentPayInfo.css'
import { calcPaymentFee } from '../../js/funtions/paymentFee';

export default function ContentPayInfo({ category, onShowToast }) {
  const { id } = useParams()
  const navigate = useNavigate();

  const [payInfo, setPayInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [baseFeeRate, setBaseFeeRate] = useState(2.9);
  const [lastPaymentDate, setLastPaymentDate] = useState(null);
  const [coupons, setCoupons] = useState([]);
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [isCouponModalOpen, setIsCouponModalOpen] = useState(false);

  useEffect(() => {
    if (!id || !/^\d+$/.test(id)) {
      setLoading(false);
      return;
    }

    let cancelled = false
    const fetchPayInfo = async () => {
      setLoading(true);
      try {
        const data = await getContractPayInfo(id);
        if (cancelled) return
        setPayInfo(data);
      } catch (error) {
        if (import.meta.env.DEV) console.debug('[ContentPayInfo] 결제 정보 조회 실패:', error);
        if (cancelled) return
        setPayInfo(null);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    const fetchLastPaymentDate = async () => {
      const date = await getLastPaymentDateByContractId(id);
      if (cancelled) return
      setLastPaymentDate(date);
    };

    fetchPayInfo();
    fetchLastPaymentDate();
    return () => { cancelled = true }
  }, [id]);

  // 기본(할인 전) 수수료율과 사용 가능한 쿠폰 목록을 조회.
  // 최소 수수료 쿠폰(FEE_DISCOUNT 중 최대 할인)을 기본 적용해
  // 기존 화면과 동일하게 할인된 수수료율을 초기 표시한다.
  useEffect(() => {
    const fetchFeeAndCoupons = async () => {
      const [feeData, available] = await Promise.all([
        getUserFee().catch(() => ({ feeRate: 2.9 })),
        getAvailableCoupons().catch(() => []),
      ]);

      if (typeof feeData?.feeRate === 'number') {
        setBaseFeeRate(feeData.feeRate);
      }

      const mapped = available.map((c) => ({
        id: c.id,
        couponCode: c.couponCode,
        couponName: c.title,
        validUntil: c.expiryDate,
        discountType: c.discountType,
        discountValue: c.discount,
      }));
      setCoupons(mapped);
      setAppliedCoupon(findBestFeeCoupon(mapped));
    };
    fetchFeeAndCoupons();
  }, []);

  if (loading) {
    return <ContentPayInfoSkeleton category={category} />;
  }

  if (!payInfo) {
    return null;
  }

  // 적용된 쿠폰이 수수료 할인(FEE_DISCOUNT)이면 기본 수수료율에서 %p 차감
  const couponDiscount = appliedCoupon?.discountType === 'FEE_DISCOUNT'
    ? Number(appliedCoupon.discountValue ?? 0)
    : 0;
  const feeRatePercent = Math.max(0, baseFeeRate - couponDiscount);
  // 일반정산 기준 (선정산 여부는 결제 단계에서 판정). 총 결제 금액에는 수수료 부가세 10% 포함.
  const { fee: serviceFee, subtotal, feeTotal } = calcPaymentFee({
    rent: payInfo.monthlyRent,
    managementFee: payInfo.managementFee,
    feeRate: feeRatePercent,
  });
  const totalAmount = subtotal + feeTotal;

  // 쿠폰 선택/해제 (null 이면 미적용)
  const handleCouponSelect = (coupon) => {
    setAppliedCoupon(coupon ?? null);
    setIsCouponModalOpen(false);
  };

  const formatCurrency = (amount) => {
    return amount.toLocaleString('ko-KR') + '원';
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    if (Number.isNaN(d.getTime())) return '';
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  };

  return (
    <div className='payInfo-content'>
      <ModalCoupon
        isOpen={isCouponModalOpen}
        onClose={() => setIsCouponModalOpen(false)}
        onSelect={handleCouponSelect}
        coupons={coupons}
        initialSelectedCoupon={appliedCoupon}
      />
      <div className='payInfo-container'>
        <div className='container-title'>
          <div className='title-main'>
            <img className='title-icon' src={category === 'store' ? iconStore : iconHouse} alt="" />
            <div className='title-text'>
              <p className='text-address'>{payInfo.address}</p>
              <p className='text-detail'>{payInfo.addressDetail}</p>
            </div>
          </div>
        </div>

        <div className='container-main'>
          {payInfo.transferFailed && (
            <p className='info-text' style={{ color: 'var(--color-error)', marginBottom: 8 }}>
              {payInfo.cancelRequiredPaymentId
                ? '입력하신 임대인 계좌로 송금하지 못했어요. 결제 취소 후 계좌 정보를 수정해 주세요.'
                : '입력하신 임대인 계좌로 송금하지 못했어요. 계좌 정보를 확인하고 수정해 주세요.'}
            </p>
          )}
          <div className='container-info'>
            <p className='info-text'>임대인</p>
            <p className='info-text thin'>{payInfo.landlordName}</p>
          </div>
          <div className='container-info'>
            <p className='info-text'>은행</p>
            <p className='info-text thin'>{payInfo.bankName}</p>
          </div>
          <div className='container-info'>
            <p className='info-text'>계좌번호</p>
            <p className='info-text thin'>{payInfo.accountNumber}</p>
          </div>
          <div className='container-info'>
            <p className='info-text'>통장 표시</p>
            <p className='info-text thin'>{payInfo.accountAlias}</p>
          </div>
          <hr className='container-divider' />
          <div className='container-info'>
            <p className='info-text'>다음 월세 납부 예상일</p>
            <p className='info-text thin'>{payInfo.paymentDateDisplay}</p>
          </div>
          <div className='container-info'>
            <p className='info-text'>월세</p>
            <p className='info-text thin'>{formatCurrency(payInfo.monthlyRent)}</p>
          </div>
          <div className='container-info'>
            <p className='info-text'>관리비</p>
            <p className='info-text thin'>{formatCurrency(payInfo.managementFee)}</p>
          </div>
          <div className='container-info'>
            <p className='info-text light'>결제 수수료 ({feeRatePercent}%)</p>
            <p className='info-text thin light'>{formatCurrency(serviceFee)}</p>
          </div>
          <div className='container-info'>
            <p className='info-text light'>부가세 (수수료의 10%)</p>
            <p className='info-text thin light'>{formatCurrency(feeTotal - serviceFee)}</p>
          </div>
          <div className='container-info button' onClick={() => setIsCouponModalOpen(true)}>
            <p className='info-text'>쿠폰 적용하기</p>
          </div>
          <hr className='container-divider' />
          <div className='container-info'>
            <p className='info-text'>예상 결제 금액</p>
            <p className='info-text highlight'>{formatCurrency(totalAmount)}</p>
          </div>
          <div className='container-button'>
            <button className='button-detail' onClick={() => navigate(`/pay/${id}/detail?category=${category}`)}>
              상세보기
            </button>
            <button className='button-pay' onClick={() => {
              // 송금 실패 건은 결제 취소가 먼저 — 취소 전에는 결제 상세로, 취소 후에는 계좌 수정으로
              if (payInfo.cancelRequiredPaymentId) {
                navigate(`/my/pay/history/${payInfo.cancelRequiredPaymentId}`)
                return
              }
              if (payInfo.transferFailed) {
                navigate(`/pay/contract/detail/${id}`)
                return
              }
              if (payInfo.status === 'DRAFT' || payInfo.status === 'REVIEW_PENDING') {
                onShowToast?.('검수가 완료되면 결제할 수 있어요')
                return
              }
              if (payInfo.status === 'CANCELLED') {
                onShowToast?.('반려되었거나 해지된 계약은 결제할 수 없어요')
                return
              }
              // 결제 완료 후 송금 완료 전(SCHEDULED, TRANSFERRING)에는 재결제 불가
              if (payInfo.status === 'SCHEDULED' || payInfo.status === 'TRANSFERRING') {
                onShowToast?.('이미 결제된 월세입니다')
                return
              }
              // payDetail(결제 정보)에서 진입했음을 표시 — proceed 헤더 뒤로가기 경로 분기용
              navigate(`/pay/proceed/${id}`, { state: { from: `/pay/${id}?category=${category}` } })
            }}>
              {payInfo.cancelRequiredPaymentId ? '결제 취소하기' : payInfo.transferFailed ? '계좌 수정하기' : '지금 결제하기'}
            </button>
          </div>
        </div>
      </div>
      {lastPaymentDate && (
        <div className='payInfo-bottom'>
            <img className='bottom-icon' src={iconCheckBlue} />
            <p className='bottom-text'>지난 결제일 <span className='highlight'>{formatDate(lastPaymentDate)}</span></p>
        </div>
      )}
    </div>
  )
}
