import { useState } from 'react'
import HeaderSimplePayDetail from '../components/payDetail/HeaderSimplePayDetail'
import { useParams, useSearchParams } from 'react-router-dom'

import '../styles/payDetail/PayDetail.css'
import ContentPayDetail from '../components/payDetail/ContentPayDetail'
import ModalDelete from '../components/payDetail/ModalDelete'
import ToastFail from '../components/_common/ToastFail'

const categoryConfig = {
  house: { title: '집' },
  store: { title: '가게' },
  etc: { title: '기타' }
}

export default function PayDetail() {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const category = searchParams.get('category') || 'house'
  const config = categoryConfig[category] || categoryConfig.house
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [toastTrigger, setToastTrigger] = useState(0)
  const [toastText, setToastText] = useState('')
  const [status, setStatus] = useState(null)
  const [transferFailed, setTransferFailed] = useState(false)
  const [cancelRequiredPaymentId, setCancelRequiredPaymentId] = useState(null)

  const handleDeleteFail = (message) => {
    setToastText('삭제할 수 없는 월세 정보입니다')
    setToastTrigger((prev) => prev + 1)
  }

  const handleEditBlocked = () => {
    setToastText(status === 'PAID'
      ? '송금 완료된 당일에는\n수정할 수 없어요'
      : '송금 대기 중 월세 정보 변경은\n결제를 취소해야 가능해요')
    setToastTrigger((prev) => prev + 1)
  }

  const handleDeleteClick = () => {
    // 결제 완료 후 송금 완료 전(SCHEDULED, TRANSFERRING)에는 삭제 불가
    if (status === 'SCHEDULED' || status === 'TRANSFERRING') {
      setToastText('송금 대기 중 월세 정보 삭제는\n결제를 취소해야 가능해요')
      setToastTrigger((prev) => prev + 1)
      return
    }
    setIsModalOpen(true)
  }

  return (
    <div className='payDetail'>
      <ToastFail trigger={toastTrigger} text={toastText} />
      {isModalOpen && (
        <ModalDelete
          onClose={() => setIsModalOpen(false)}
          onDeleteFail={handleDeleteFail}
          contractId={id}
        />
      )}
      <HeaderSimplePayDetail title={config.title + ' 등록 상세 내역'} contractId={id} category={category} status={status} transferFailed={transferFailed} cancelRequiredPaymentId={cancelRequiredPaymentId} onEditBlocked={handleEditBlocked} />
      <ContentPayDetail id={id} category={category} onDeleteClick={handleDeleteClick} onStatusChange={(nextStatus, failed, cancelPaymentId) => { setStatus(nextStatus); setTransferFailed(!!failed); setCancelRequiredPaymentId(cancelPaymentId ?? null) }} />
    </div>
  )
}
