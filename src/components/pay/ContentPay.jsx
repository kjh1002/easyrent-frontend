import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import iconInfoGray from '@img/pay/iconInfoGray.svg'
import iconHouseLight from '@img/pay/iconHouseLight.svg'
import iconHouseBlue from '@img/pay/iconHouseBlue.svg'
import iconStoreLight from '@img/pay/iconStoreLight.svg'
import iconETCLight from '@img/pay/iconETCLight.svg'
import arrowGray from '@img/my/arrowBlack.svg'

import '../../styles/pay/ContentPay.css'
import ModalFlow from './ModalFlow'

// 카테고리별 아이콘 매핑
const CATEGORY_ICONS = {
  house: iconHouseLight,
  store: iconStoreLight,
  etc: iconETCLight,
}

// 카테고리별 빈 상태 메시지 매핑
const CATEGORY_EMPTY_MESSAGES = {
  house: { description: '집 카테고리에 새로운 월세를 추가해보세요' },
  store: { description: '회사 카테고리에 새로운 월세를 추가해보세요' },
  etc: { description: '기타 카테고리에 새로운 월세를 추가해보세요' },
}

// 금액 포맷팅 함수
const formatAmount = (amount) => {
  return amount.toLocaleString('ko-KR')
}

export default function ContentPay({ category = 'house', allPayList = [] }) {
  const navigate = useNavigate()
  const [isModalOpen, setIsModalOpen] = useState(false)

  // 카테고리별 필터링
  const payList = allPayList.filter((item) => item.category === category)
  const hasPayments = payList.length > 0
  const emptyMessage = CATEGORY_EMPTY_MESSAGES[category] || CATEGORY_EMPTY_MESSAGES.house

  return (
    <>
      {isModalOpen && <ModalFlow onClose={() => setIsModalOpen(false)} />}

      {hasPayments ? (
        <div className='content-hasValue'>
          <div className='content-info' onClick={() => setIsModalOpen(true)}>
            <p className='info-text'>간편한 월세 결제 프로세스</p>
            <img className='info-icon' src={iconInfoGray} alt="" />
          </div>

          <div className='content-payList'>
            {payList.map((item) => (
              <div key={item.id} className='payList-container'>
                <div className='payList-icon'>
                  <img className='icon-image' src={CATEGORY_ICONS[item.category] || iconHouseLight} alt="" />
                </div>
                <div className='payList-main'>
                  <div className='payList-top'>
                    <div className='payList-text'>
                      <p className='text-address'>{item.address}</p>
                      <p className='text-amount'>월세 {formatAmount(item.amount)}원</p>
                    </div>
                    <Link className='payList-arrow' to={`/pay/${item.id}?category=${category}`}>
                      <img className='arrow-image' src={arrowGray} alt="" />
                    </Link>
                  </div>
                  <div className='payList-bottom'>
                    <p className='bottom-date'>월세 납부일 {item.nextPayDate}</p>
                    {item.status === 'REVIEW_PENDING' && (
                      <div className='bottom-badge'>
                        <p className='badge-text'>검수대기</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className='content-button'>
            <button className='button-add' onClick={() => navigate('/pay/contract')}>+ 월세 정보 추가하기</button>
          </div>
        </div>
      ) : (
        <div className='content-empty'>
          <div className='empty-title'>
            <img className='title-icon' src={iconHouseBlue} alt="" />
            <div className='title-text'>
              <p className='text-name'>등록된 월세가 없어요</p>
              <p className='text-description'>{emptyMessage.description}</p>
            </div>
          </div>

          <div className='content-button'>
            <button className='button-add' onClick={() => navigate('/pay/contract')}>+ 월세 정보 추가하기</button>
          </div>
        </div>
      )}
    </>
  )
}
