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

  const handleDeleteFail = (message) => {
    setToastText('삭제할 수 없는 월세 정보입니다')
    setToastTrigger((prev) => prev + 1)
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
      <HeaderSimplePayDetail title={config.title + ' 등록 상세 내역'} contractId={id} category={category} />
      <ContentPayDetail id={id} category={category} onDeleteClick={() => setIsModalOpen(true)} />
    </div>
  )
}
