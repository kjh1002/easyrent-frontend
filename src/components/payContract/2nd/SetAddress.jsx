import { useState, useEffect, useRef } from 'react'
import ModalAddress from './ModalAddress'
import ModalAddressDetail from './ModalAddressDetail'
import iconSearch from '@img/pay/iconSearch.svg'
import iconAliasETC from '@img/pay/iconAliasETC.svg'
import iconAliasETCOn from '@img/pay/iconAliasETCOn.svg'
import iconAliasStore from '@img/pay/iconAliasStore.svg'
import iconAliasStoreOn from '@img/pay/iconAliasStoreOn.svg'
import iconAliasHome from '@img/pay/iconAliasHome.svg'
import iconAliasHomeOn from '@img/pay/iconAliasHomeOn.svg'

import '../../../styles/payContract/2nd/SetAddress.css'

export default function SetAddress({ data, onSelectionChange }) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)
  const [pendingAddress, setPendingAddress] = useState(null)
  const [selectedAddress, setSelectedAddress] = useState(data?.address || null)
  const [selectedAlias, setSelectedAlias] = useState(data?.alias || null)
  const [searchState, setSearchState] = useState({ query: '', results: [] })

  const isInitialized = useRef(false)

  // data prop이 변경될 때 내부 state 동기화 (초기화 시에만)
  useEffect(() => {
    if (data && !isInitialized.current) {
      isInitialized.current = true
      setSelectedAddress(data.address || null)
      setSelectedAlias(data.alias || null)
    }
  }, [data])

  const handleSelectAddress = (address) => {
    setPendingAddress(address)
    setIsModalOpen(false)
    setIsDetailModalOpen(true)
  }

  const handleDetailConfirm = ({ address, detail }) => {
    const finalAddress = detail
      ? { ...address, detail, title: `${address.title}, ${detail}` }
      : address
    setSelectedAddress(finalAddress)
    setIsDetailModalOpen(false)
    setPendingAddress(null)
    onSelectionChange?.({ address, alias: selectedAlias, addressDetail: detail })
  }

  const handleDetailBack = () => {
    setIsDetailModalOpen(false)
    setIsModalOpen(true)
  }

  const handleDetailClose = () => {
    setIsDetailModalOpen(false)
    setPendingAddress(null)
  }

  const handleAliasSelect = (alias) => {
    setSelectedAlias(alias)
    onSelectionChange?.({ address: selectedAddress, alias, addressDetail: null })
  }

  return (
    <div className='setSecond-setAddress'>
      {isModalOpen && (
        <ModalAddress
          onClose={() => setIsModalOpen(false)}
          onSelect={handleSelectAddress}
          searchState={searchState}
          onSearchStateChange={setSearchState}
          selectedId={selectedAddress?.id}
        />
      )}
      {isDetailModalOpen && (
        <ModalAddressDetail
          onClose={handleDetailClose}
          onBack={handleDetailBack}
          onConfirm={handleDetailConfirm}
          selectedAddress={pendingAddress}
        />
      )}

      <p className='setAddress-title'>월세 결제 주소지</p>
      <button className='setAddress-search' onClick={() => setIsModalOpen(true)}>
        <img className='search-icon' src={iconSearch} alt="" />
        <p className={`search-text ${selectedAddress ? 'active' : ''}`}>{selectedAddress ? selectedAddress.title : '주소를 검색해주세요'}</p>
      </button>
      {selectedAddress && (
        <div className='setAddress-alias'>
          <p className='alias-title'>주소 별칭</p>
          <div className='alias-container'>
            <button className={`alias-button ${selectedAlias === 'home' ? 'active' : ''}`} onClick={() => handleAliasSelect('home')}>
              <img className='button-icon' src={selectedAlias === 'home' ? iconAliasHomeOn : iconAliasHome} alt="" />
              <p className='button-text'>집</p>
            </button>
            <button className={`alias-button ${selectedAlias === 'store' ? 'active' : ''}`} onClick={() => handleAliasSelect('store')}>
              <img className='button-icon' src={selectedAlias === 'store' ? iconAliasStoreOn : iconAliasStore} alt="" />
              <p className='button-text'>회사</p>
            </button>
            <button className={`alias-button ${selectedAlias === 'etc' ? 'active' : ''}`} onClick={() => handleAliasSelect('etc')}>
              <img className='button-icon' src={selectedAlias === 'etc' ? iconAliasETCOn : iconAliasETC} alt="" />
              <p className='button-text'>기타</p>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
