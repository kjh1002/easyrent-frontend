import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ContractListItem from './ContractListItem'
import imgCalendarIcon from '@img/home/calendar-icon.svg'
import '../../styles/pay/UpcommingPay.css'

export default function UpcommingPay({ contracts = [] }) {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('집') // '집', '회사', '기타'

  // 탭별 필터링
  const getFilteredContracts = () => {
    const tabAliasMap = {
      '집': 'home',
      '회사': 'store',
      '기타': 'etc'
    }
    const aliasToFilter = tabAliasMap[activeTab]

    return contracts.filter(contract =>
      contract.alias === aliasToFilter ||
      contract.addressAlias === aliasToFilter
    )
  }

  const filteredContracts = getFilteredContracts()
  const hasContracts = contracts.length > 0

  const handleAddContract = () => {
    navigate('/pay/contract')
  }

  // 빈 상태
  if (!hasContracts) {
    return (
      <div className='pay-upcomming'>
        <p className='upcomming-title'>다음 결제 예정</p>

        <div className='upcomming-empty'>
          <img className='empty-icon' src={imgCalendarIcon} alt="" />
          <div className='empty-text'>
            <p className='text-title'>등록된 월세가 없어요</p>
            <p className='text-description'>월세를 등록하고 간편하게 결제하세요</p>
          </div>
        </div>
      </div>
    )
  }

  // 계약 리스트 상태
  return (
    <div className='pay-upcomming'>
      <p className='upcomming-title'>간편한 월세 결제 프로세스</p>

      {/* 탭 네비게이션 */}
      <div className='upcomming-tabs'>
        {['집', '회사', '기타'].map(tab => (
          <button
            key={tab}
            className={`tab-button ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* 계약 리스트 */}
      <div className='upcomming-list'>
        {filteredContracts.length > 0 ? (
          filteredContracts.map(contract => (
            <ContractListItem key={contract.id} contract={contract} />
          ))
        ) : (
          <div className='list-empty'>
            <p className='empty-message'>등록된 {activeTab}이 없어요</p>
          </div>
        )}
      </div>

      {/* 다른 집 추가하기 버튼 */}
      <button className='upcomming-add-button' onClick={handleAddContract}>
        + 다른 집 추가하기
      </button>
    </div>
  )
}
