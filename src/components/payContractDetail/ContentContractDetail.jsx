import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { getContractDetail } from '../../js/apis/contracts/contracts'
import { getMyProfile } from '../../js/apis/user/info'
import iconSuccess from '@img/pay/iconSuccess.svg'

import '../../styles/payContractDetail/ContentContractDetail.css'

export default function ContentContractDetail({ onReviewStatusChange, onContractDataChange }) {
  const { id } = useParams()
  const [contractData, setContractData] = useState(null)
  const [userName, setUserName] = useState(null)

  useEffect(() => {
    const load = async () => {
      const [data, user] = await Promise.all([
        getContractDetail(id),
        getMyProfile().catch(() => null),
      ])
      setContractData(data)
      setUserName(user?.name ?? null)
      onReviewStatusChange?.(data.isUnderReview)
      onContractDataChange?.(data)
    }
    load()
  }, [id])

  if (!contractData) {
    return null
  }

  const { tenant, landlord, address, payment, rent } = contractData
  // 이름 = 로그인한 사용자 이름, 통장 표시 이름 = 계약에 저장된 tenantName
  const tenantDisplayName = tenant.displayName ?? ''

  return (
    <div className='contractDetail-content'>
      <div className='content-title'>
        <img className='title-icon' src={iconSuccess} alt="" />
        <p className='title-name'>월세 정보 등록을 완료했어요</p>
        <p className='title-desciption'>등록하신 내용을 확인해주세요</p>
      </div>

      <div className='content-container'>
        <div className='container-info'>
          <div className='info-title'>
            <p className='title-text'>임차인 정보</p>
          </div>
          <div className='info-infoList'>
            {(userName || tenant.name) && (
              <div className='info-container'>
                <p className='info-name'>이름</p>
                <div className='info-descriptionContainer'>
                  <p className='info-desciption'>{userName ?? tenant.name}</p>
                </div>
              </div>
            )}
            {tenantDisplayName && (
              <div className='info-container'>
                <p className='info-name'>통장 표시 이름</p>
                <div className='info-descriptionContainer'>
                  <p className='info-desciption'>{tenantDisplayName}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className='container-info'>
          <div className='info-title'>
            <p className='title-text'>집주인 정보</p>
          </div>
          <div className='info-infoList'>
            {landlord.name && (
              <div className='info-container'>
                <p className='info-name'>이름</p>
                <div className='info-descriptionContainer'>
                  <p className='info-desciption'>{landlord.name}</p>
                  {landlord.isCorporate && (
                    <div className='info-badge'>
                      <p className='badge-text'>법인</p>
                    </div>
                  )}
                </div>
              </div>
            )}
            {landlord.depositorName && (
              <div className='info-container'>
                <p className='info-name'>예금주</p>
                <div className='info-descriptionContainer'>
                  <p className='info-desciption'>{landlord.depositorName}</p>
                </div>
              </div>
            )}
            {landlord.accountNumber && (
              <div className='info-container'>
                <p className='info-name'>계좌번호</p>
                <div className='info-descriptionContainer'>
                  <p className='info-desciption'>{landlord.accountNumber}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className='container-info'>
          <div className='info-title'>
            <p className='title-text'>주소 정보</p>
          </div>
          <div className='info-infoList'>
            {address.fullAddress && (
              <div className='info-container'>
                <p className='info-name'>주소</p>
                <div className='info-descriptionContainer'>
                  <p className='info-desciption'>{address.fullAddress}</p>
                </div>
              </div>
            )}
            {address.detail && (
              <div className='info-container'>
                <p className='info-name'>상세주소</p>
                <div className='info-descriptionContainer'>
                  <p className='info-desciption'>{address.detail}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className='container-info'>
          <div className='info-title'>
            <p className='title-text'>결제 정보</p>
          </div>
          <div className='info-infoList'>
            {payment.type && (
              <div className='info-container'>
                <p className='info-name'>결제 유형</p>
                <div className='info-descriptionContainer'>
                  <p className='info-desciption'>{payment.type === 'auto' ? '매월 자동 결제' : '일회성 결제'}</p>
                </div>
              </div>
            )}
            {(payment.autoDay || payment.manualDate) && (
              <div className='info-container'>
                <p className='info-name'>결제일</p>
                <div className='info-descriptionContainer'>
                  <p className='info-desciption'>
                    {payment.autoDay ? `${payment.autoDay}일` : payment.manualDate}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className='container-info'>
          <div className='info-title'>
            <p className='title-text'>월세 정보</p>
          </div>
          <div className='info-infoList'>
            {rent.amount > 0 && (
              <div className='info-container'>
                <p className='info-name'>월세 금액</p>
                <div className='info-descriptionContainer'>
                  <p className='info-desciption'>{rent.amount.toLocaleString()}원</p>
                </div>
              </div>
            )}
            {rent.managementFee > 0 && (
              <div className='info-container'>
                <p className='info-name'>관리비</p>
                <div className='info-descriptionContainer'>
                  <p className='info-desciption'>{rent.managementFee.toLocaleString()}원</p>
                </div>
              </div>
            )}
            {rent.totalAmount > 0 && (
              <div className='info-container highlight'>
                <p className='info-name'>총 결제 금액</p>
                <div className='info-descriptionContainer'>
                  <p className='info-desciption'>{rent.totalAmount.toLocaleString()}원</p>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  )
}
