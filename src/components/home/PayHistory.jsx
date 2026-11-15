import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import imgArrowBlueSmall from '@img/home/arrow-blue-small.svg'
import imgCalendarIcon from '@img/home/calendar-icon.svg'
import imgChevronRightGray from '@img/home/chevron-right-gray.svg'
import imgChevronRightBlue from '@img/home/chevron-right-blue.svg'
import '../../styles/home/PayHistory.css'
import { getPaymentHistoryRecent } from '../../js/apis/contracts/pay'
import { truncateMiddle } from '../../js/funtions/format/address'
import { useAddressMaxLength } from '../../js/hooks/useAddressMaxLength'
import PayHistorySkeleton from './PayHistorySkeleton'

export default function PayHistory({ onOpenModal }) {
  const navigate = useNavigate()
  const [paymentHistory, setPaymentHistory] = useState(null)
  const addressMaxLength = useAddressMaxLength()

  useEffect(() => {
    let cancelled = false
    const fetchPaymentHistoryRecent = async () => {
      try {
        const data = await getPaymentHistoryRecent()
        if (!cancelled) setPaymentHistory(Array.isArray(data) ? data : [])
      } catch (error) {
        if (import.meta.env.DEV) console.debug('[PayHistory] 최근 결제 내역 조회 실패:', error)
        if (!cancelled) setPaymentHistory([])
      }
    }
    fetchPaymentHistoryRecent()
    return () => { cancelled = true }
  }, [])

  if (paymentHistory === null) return <PayHistorySkeleton />

  const isEmpty = paymentHistory.length === 0

  return (
    <div className='home-paymentHistory'>
      <div className='paymentHistory-header'>
        <p className='header-title'>최근 결제 내역</p>
        {isEmpty ? (
          <button className='header-more' onClick={onOpenModal}>
            <img src={imgChevronRightGray} alt='더보기' className='more-icon' />
          </button>
        ) : (
          <button className='header-more' onClick={() => navigate('/my/pay/history')}>
            <span className='more-text'>전체보기</span>
            <img src={imgChevronRightBlue} alt='전체보기' className='more-icon blue' />
          </button>
        )}
      </div>
      {isEmpty ? (
        <div className='paymentHistory-empty'>
          <div className='empty-icon'>
            <img src={imgCalendarIcon} alt='' className='icon-image' />
          </div>
          <div className='empty-text'>
            <p className='text-title'>아직 결제 내역이 없어요</p>
            <p className='text-description'>월세를 등록하고 첫 결제를 시작해보세요</p>
          </div>
          <button className='empty-button' onClick={onOpenModal}>
            <span className='button-text'>첫 결제하기</span>
            <img src={imgArrowBlueSmall} alt='' className='button-arrow' />
          </button>
        </div>
      ) : (
        <div className='paymentHistory-list'>
          {paymentHistory.map((item, index) => (
            <div key={item.id || index}>
              <div className='list-item' onClick={() => navigate(`/my/pay/history/${item.id}`)}>
                <div className='item-row'>
                  <span className='row-address'>{truncateMiddle(item.address, addressMaxLength)}</span>
                  <span className={`row-amount ${item.status}`}>{item.amount.toLocaleString()}원</span>
                </div>
                <div className='item-row'>
                  <span className='row-date'>{item.date}</span>
                  <span className={`row-status ${item.status}`}>
                    {item.status === 'completed' && '결제 완료'}
                    {item.status === 'transferring' && '송금중'}
                    {item.status === 'transferred' && '송금 완료'}
                    {item.status === 'transfer_failed' && '송금 실패'}
                    {item.status === 'cancel_requested' && '취소 처리 중'}
                    {item.status === 'failed' && '결제 취소'}
                  </span>
                </div>
              </div>
              {index < paymentHistory.length - 1 && <hr className='list-divider' />}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
