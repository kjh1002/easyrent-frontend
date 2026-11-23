import React, { useEffect, useState } from 'react'

import { getContractDetail } from '../../js/apis/contract'

import iconHouse from '@img/home/house-icon.svg'
import iconStore from '@img/home/building-icon.svg'
import iconCheckBlue from '@img/signUp/check-circle-blue.svg'
import ContentPayDetailSkeleton from './ContentPayDetailSkeleton'
import '../../styles/payDetail/ContentPayDetail.css'

export default function ContentPayDetail({ id, category, onDeleteClick, onStatusChange }) {
  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id || !/^\d+$/.test(String(id))) {
      setLoading(false);
      return;
    }

    let cancelled = false
    const fetchDetail = async () => {
      setLoading(true);
      try {
        const data = await getContractDetail(id);
        if (cancelled) return
        setDetail(data);
        onStatusChange?.(data.status, data.transferFailed, data.cancelRequiredPaymentId);
      } catch (error) {
        if (import.meta.env.DEV) console.debug('[ContentPayDetail] 계약 상세 정보 조회 실패:', error);
        if (cancelled) return
        setDetail(null);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchDetail();
    return () => { cancelled = true }
  }, [id]);

  if (loading) {
    return <ContentPayDetailSkeleton category={category} />;
  }

  if (!detail) {
    return null;
  }

  const formatCurrency = (amount) => {
    return amount.toLocaleString('ko-KR') + '원';
  };

  const totalAmount = detail.monthlyRent + detail.managementFee;

  return (
    <div className='payDetail-content'>
      <div className='content-address'>
        <img className='address-icon' src={category === 'store' ? iconStore : iconHouse} alt="" />
        <div className='address-text'>
          <p className='text-title'>{detail.address}</p>
          <p className='text-description'>{detail.addressDetail}</p>
        </div>
      </div>
      <div className='content-container'>
        <div className='container-title'>
          <p className='title-text'>결제 일정</p>
        </div>
        <div className='container-text'>
          <p className='text-name'>결제 유형</p>
          <p className='text-value'>{detail.paymentType === 'ONE_TIME' ? '일회성 결제' : '매월 정기 결제'}</p>
        </div>
        {detail.paymentType !== 'ONE_TIME' && (
          <div className='container-text'>
            <p className='text-name'>승인 일시</p>
            <p className='text-value'>매월 {detail.paymentDay}일</p>
          </div>
        )}
        <div className='container-text'>
          <p className='text-name'>월세 납부일</p>
          <p className='text-value'>{detail.paymentDateDisplay}</p>
        </div>
      </div>
      <div className='content-container'>
        <div className='container-title'>
          <p className='title-text'>임대인 정보</p>
        </div>
        <div className='container-text'>
          <p className='text-name'>이름</p>
          <p className='text-value'>{detail.landlordName}</p>
        </div>
        <div className='container-text'>
          <p className='text-name'>은행</p>
          <p className='text-value'>{detail.bankName}</p>
        </div>
        <div className='container-text'>
          <p className='text-name'>계좌 번호</p>
          <p className='text-value'>{detail.accountNumber}</p>
        </div>
      </div>
      <div className='content-container'>
        <div className='container-title'>
          <p className='title-text'>통장 표시 정보</p>
        </div>
        <div className='container-text'>
          <p className='text-name'>통장에 표시될 이름</p>
          <p className='text-value'>{detail.accountAlias}</p>
        </div>
      </div>
      <div className='content-container'>
        <div className='container-title'>
          <p className='title-text'>결제 정보</p>
        </div>
        <div className='container-text'>
          <p className='text-name'>월세 금액</p>
          <p className='text-value'>{formatCurrency(detail.monthlyRent)}</p>
        </div>
        <div className='container-text'>
          <p className='text-name'>관리비</p>
          <p className='text-value'>{formatCurrency(detail.managementFee)}</p>
        </div>
        <div className='container-text'>
          <p className='text-name highlight'>합계</p>
          <p className='text-value highlight'>{formatCurrency(totalAmount)}</p>
        </div>
      </div>
      <button className='content-delete' onClick={onDeleteClick}>등록 내역 삭제하기</button>
    </div>
  )
}
