import { useState, useEffect } from 'react'

import { getPaymentHistoryAll } from '../../js/apis/contracts/pay'
import { truncateMiddle } from '../../js/funtions/format/address'
import { useAddressMaxLength } from '../../js/hooks/useAddressMaxLength'

import iconPayHistory from '@img/pay/iconPayHistory.svg'
import iconHome from '@img/pay/iconHome.svg'
import iconStore from '@img/pay/iconStore.svg'

import PayHistoryContentSkeleton from './PayHistoryContentSkeleton'
import '../../styles/myPayHistory/PayHistoryContent.css'
import { Link } from 'react-router-dom'

const STATUS_LABEL = {
  completed: '결제 완료',
  transferring: '송금중',
  transferred: '송금 완료',
  transfer_failed: '송금 실패',
  cancel_requested: '취소 처리 중',
  cancelled: '결제 취소',
};

// 취소 처리 중(PG 처리 대기)도 결제 취소와 같은 탭·같은 색으로 보여준다
const isCancelStatus = (status) => status === 'cancelled' || status === 'cancel_requested'

const CATEGORY_ICON = {
  home: iconHome,
  store: iconStore,
};

export default function PayHistoryContent({ filter = 'all' }) {
  // null = 불러오는 중, [] = 내역 없음
  const [historyList, setHistoryList] = useState(null);
  const addressMaxLength = useAddressMaxLength();

  useEffect(() => {
    let cancelled = false
    const fetchHistory = async () => {
      let data = []
      try {
        data = await getPaymentHistoryAll();
      } catch (error) {
        if (import.meta.env.DEV) console.debug('[PayHistoryContent] 결제 내역 조회 실패:', error)
      }
      if (cancelled) return
      setHistoryList(data);
    };
    fetchHistory();
    return () => { cancelled = true }
  }, []);

  if (historyList === null) return <PayHistoryContentSkeleton />

  const filteredList = historyList.filter((item) => {
    if (filter === 'all') return true
    if (filter === 'complete') return ['completed', 'transferring', 'transferred', 'transfer_failed'].includes(item.status)
    if (filter === 'cancelled') return isCancelStatus(item.status)
    return true
  })

  if (filteredList.length === 0) {
    return (
      <div className='payHistory-content'>
        <div className='history-empty'>
          <div className='empty-content'>
            <img src={iconPayHistory} alt="" className='content-icon' />
            <div className='content-text'>
              <p className='text-title'>결제 내역이 없습니다</p>
              <p className='text-description'>결제한 후 확인해주세요</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className='payHistory-content'>
      <div className='history-historyList'>
        {filteredList.map((item) => (
          <Link
            key={item.id}
            className={`historyList-container${isCancelStatus(item.status) ? ' cancelled' : ''}`}
            to={`/my/pay/history/${item.id}`}
          >
            <div className='container-image'>
              <img className='image-icon' src={CATEGORY_ICON[item.category] || iconHome} alt="" />
              <div className='image-badge'>
                <p className='badge-text'>{STATUS_LABEL[item.status] || item.status}</p>
              </div>
            </div>
            <div className='container-text'>
              <div className='text-title'>
                <p className='title-address'>{truncateMiddle(item.address, addressMaxLength)}</p>
                <p className='title-price'>{item.amount.toLocaleString()}원</p>
              </div>
              <div className='text-description'>
                <p className='description-date'>{item.date}</p>
                <p className='description-type'>{item.type}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
