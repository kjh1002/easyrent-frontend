import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { convertContractToDraft } from '../../js/apis/contracts/contracts'

import '../../styles/payContractDetail/NavigatorContractDetail.css'

export default function NavigatorContractDetail({ isUnderReview, onShowToast, contractData, onEditBlocked }) {
  const navigate = useNavigate()
  const { id } = useParams()

  const handleEdit = async () => {
    if (!contractData) return

    // 송금 실패한 결제를 취소하기 전에는 수정 불가 — 취소 버튼이 있는 결제 상세로 보낸다
    if (contractData.cancelRequiredPaymentId) {
      navigate(`/my/pay/history/${contractData.cancelRequiredPaymentId}`)
      return
    }

    // 결제 완료 후 송금 완료 전(SCHEDULED, TRANSFERRING)·송금 완료(PAID) 후에는 수정 불가
    if (contractData.status === 'PAID' || ((contractData.status === 'SCHEDULED' || contractData.status === 'TRANSFERRING') && !contractData.transferFailed)) {
      onEditBlocked?.()
      return
    }

    try {
      // Contract 데이터를 Draft 형식으로 변환
      const draftData = convertContractToDraft(contractData)

      // localStorage에 임시 저장 (draft API 대신)
      localStorage.setItem('editingContract', JSON.stringify({
        ...draftData,
        isEditing: true,
        originalContractId: contractData.id
      }))

      // 수정 완료 후 돌아올 상세 URL에 id 포함 (id 없으면 상세 조회 시 아무것도 안 뜸)
      navigate(`/pay/contract/edit/${id}`, { state: { redirectPath: `/pay/contract/detail/${id}` } })
    } catch (err) {
      console.error('계약 수정 준비 실패:', err)
    }
  }

  const handlePayLater = () => {
    navigate('/')
  }

  const handlePay = () => {
    if (isUnderReview) {
      onShowToast?.()
      return
    }
    navigate(`/pay/proceed/${id}`)
  }

  return (
    <div className='contractDetail-navigator'>
      <div className='navigator-top'>
        <button className='top-edit' onClick={handleEdit}>수정</button>
        <button className='top-prev' onClick={handlePayLater}>나중에 결제하기</button>
      </div>
      <button className='navigator-pay' onClick={handlePay}>결제하러 가기</button>
    </div>
  )
}
