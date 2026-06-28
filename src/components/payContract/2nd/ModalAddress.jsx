import { useState, useEffect, useRef } from 'react'

import { searchAddress } from '../../../js/apis/contracts/address'

import iconSearch from '@img/pay/iconSearch.svg'
import iconClose from '@img/home/x-close.svg'

import '../../../styles/payContract/2nd/ModalAddress.css'

export default function ModalAddress({
  onClose,
  onSelect,
  searchState,
  onSearchStateChange,
  selectedId: initialSelectedId,
}) {
  const [isClosing, setIsClosing] = useState(false)
  const [selectedId, setSelectedId] = useState(initialSelectedId || null)

  const { query: searchQuery, results: searchResults } = searchState
  const [inputValue, setInputValue] = useState(searchQuery)
  const debounceRef = useRef(null)
  const isFirstRender = useRef(true)

  // 500ms 디바운싱 처리된 검색
  useEffect(() => {
    // 첫 렌더링(모달 오픈) 시에는 API 요청하지 않음
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }

    if (debounceRef.current) {
      clearTimeout(debounceRef.current)
    }

    const query = inputValue.trim()

    if (query === '') {
      onSearchStateChange?.({ query: '', results: [] })
      return
    }

    debounceRef.current = setTimeout(async () => {
      setSelectedId(null)
      const results = await searchAddress(query)
      onSearchStateChange?.({ query, results })
    }, 500)

    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current)
      }
    }
  }, [inputValue])

  const handleClose = () => {
    setIsClosing(true)
    setTimeout(() => {
      onClose?.()
    }, 300)
  }

  const handleSelect = (address) => {
    setSelectedId(address.id)
    onSelect?.(address)
  }

  return (
    <>
      <div className={`setSecond-modalBg ${isClosing ? 'closing' : ''}`} onClick={handleClose}></div>
      <div className={`setSecond-modalAddress ${isClosing ? 'closing' : ''}`}>
        <div className='modalAddress-header'>
          <p className='header-title'>주소 검색</p>
          <img
            className='header-close'
            src={iconClose}
            alt="닫기"
            onClick={handleClose}
          />
        </div>

        <div className='modalAddress-search'>
          <img className='search-icon' src={iconSearch} alt="" />
          <input
            className='search-input'
            type="text"
            placeholder='동명(읍, 면)으로 검색 (예: 강남동)'
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
        </div>

        <div className='modalAddress-result'>
          {inputValue.trim() === '' && (
            <div className='result-init'>
              <p className='init-title'>이렇게 검색해보세요</p>
              <div className='init-example'>
                <div className='example-badge'>도로명 검색</div>
                <p className='example-text'>영동대로 511</p>
              </div>
              <div className='init-example'>
                <div className='example-badge'>동(지번) 검색</div>
                <p className='example-text'>삼성동</p>
              </div>
              <div className='init-example'>
                <div className='example-badge'>건물명 검색</div>
                <p className='example-text'>트레이드 타워</p>
              </div>
            </div>
          )}
          {searchResults.length === 0 && inputValue.trim() !== '' && (
            <p style={{ padding: '20px', textAlign: 'center', color: '#999' }}>
              검색 결과가 없습니다
            </p>
          )}
          {searchResults.map((address) => {
            return (
              <div
                key={address.id}
                className={`result-address ${selectedId === address.id ? 'active' : ''}`}
                onClick={() => handleSelect(address)}
              >
                <p className='address-title'>{address.title}</p>
                <p className='address-name'>{address.name}</p>
              </div>
            )
          })}
        </div>
      </div>
    </>
  )
}
