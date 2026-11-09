import { useState, useEffect } from 'react'
import { useSearchParams, useLocation } from 'react-router'
import Header from '../components/_common/Header'

import '../styles/pay/Pay.css'
import IntroPay from '../components/pay/IntroPay'
import FeePay from '../components/pay/FeePay'
import UpcommingPay from '../components/pay/UpcommingPay'
import ModalCalFee from '../components/pay/ModalCalFee'
import TabPay from '../components/pay/TabPay'
import ContentPay from '../components/pay/ContentPay'
import ContentPaySkeleton from '../components/pay/ContentPaySkeleton'
import ToastSuccess from '../components/_common/ToastSuccess'
import { getContracts } from '../js/apis/contracts/contracts'

export default function Pay() {
  const [searchParams] = useSearchParams()
  const location = useLocation()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [activeTab, setActiveTab] = useState(
    location.state?.tab || searchParams.get('tab') || 'house'
  )
  const [contracts, setContracts] = useState([])
  const [loading, setLoading] = useState(true)
  const [toastTrigger, setToastTrigger] = useState(0)

  // 계약서 수정 완료 후 이동해 온 경우 토스트 표시
  useEffect(() => {
    if (location.state?.toast) {
      setToastTrigger(prev => prev + 1)
      // state 초기화 (뒤로가기 시 토스트 재표시 방지)
      window.history.replaceState({}, document.title)
    }
  }, [location.state])

  useEffect(() => {
    const fetchContracts = async () => {
      try {
        setLoading(true)
        const data = await getContracts()

        // addresses 배열을 contracts 배열로 변환
        const contractsData = data.addresses || []
        setContracts(contractsData)
      } catch (error) {
        console.error('Failed to fetch contracts:', error)
        setContracts([])
      } finally {
        setLoading(false)
      }
    }

    fetchContracts()
  }, [])

  const hasPayments = contracts.length > 0

  return (
    <div className='pay'>
      <ToastSuccess trigger={toastTrigger} text={location.state?.toast} />
      {isModalOpen && <ModalCalFee onClose={() => setIsModalOpen(false)} />}
      <Header />

      {loading ? (
        <div className='pay-content'>
          <TabPay activeTab={activeTab} onTabChange={setActiveTab} />
          <ContentPaySkeleton category={activeTab} />
        </div>
      ) : hasPayments ? (
        <div className='pay-content'>
          <TabPay activeTab={activeTab} onTabChange={setActiveTab} />
          <ContentPay category={activeTab} allPayList={contracts} />
        </div>
      ) : (
        <div className='pay-content empty'>
          <IntroPay />
          <FeePay onOpenModal={() => setIsModalOpen(true)} />
          <UpcommingPay />
        </div>
      )}
    </div>
  )
}
