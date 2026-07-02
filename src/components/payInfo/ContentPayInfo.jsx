import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

import { getContractPayInfo } from '../../js/apis/contract'
import { getLastPaymentDateByContractId } from '../../js/apis/contracts/pay'
import { getMinFeeRateFromStorage } from '../../js/funtions/minFeeRate'

import iconHouse from '@img/home/house-icon.svg'
import iconStore from '@img/home/store-icon.svg'
import arrowWhite from '@img/pay/arrowWhite.svg'
import iconCheckBlue from '@img/pay/iconCheckBlue.svg'

import '../../styles/payInfo/ContentPayInfo.css'

export default function ContentPayInfo({ category, onShowToast }) {
  const { id } = useParams()
  const navigate = useNavigate();

  const [payInfo, setPayInfo] = useState(null);
  const [minFeeRate, setMinFeeRate] = useState(null);
  const [lastPaymentDate, setLastPaymentDate] = useState(null);

  useEffect(() => {
    if (!id || !/^\d+$/.test(id)) return;

    const fetchPayInfo = async () => {
      try {
        const data = await getContractPayInfo(id);
        setPayInfo(data);
      } catch (error) {
        console.error('결제 정보 조회 실패:', error);
      }
    };

    const fetchLastPaymentDate = async () => {
      const date = await getLastPaymentDateByContractId(id);
      setLastPaymentDate(date);
    };

    fetchPayInfo();
    fetchLastPaymentDate();
  }, [id]);

  useEffect(() => {
    const cached = getMinFeeRateFromStorage();
    if (typeof cached === 'number') {
      setMinFeeRate(cached);
    }
  }, []);

  if (!payInfo) {
    return null;
  }

  const feeRatePercent = typeof minFeeRate === 'number' ? minFeeRate : 2.5;
  const serviceFee = Math.round((payInfo.monthlyRent + payInfo.managementFee) * (feeRatePercent / 100));
  const totalAmount = payInfo.monthlyRent + payInfo.managementFee + serviceFee;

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
          <hr className='container-divider' />
          <div className='container-info'>
            <p className='info-text'>총 결제 금액</p>
            <p className='info-text highlight'>{formatCurrency(totalAmount)}</p>
          </div>
          <div className='container-button'>
            <button className='button-detail' onClick={() => navigate(`/pay/${id}/detail?category=${category}`)}>
              상세보기
            </button>
            <button className='button-pay' onClick={() => {
              if (payInfo.status === 'DRAFT' || payInfo.status === 'REVIEW_PENDING') {
                onShowToast?.()
                return
              }
              navigate(`/pay/proceed/${id}`)
            }}>
              지금 결제하기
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
