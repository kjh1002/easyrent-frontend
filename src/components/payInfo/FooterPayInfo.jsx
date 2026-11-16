import React, { useState, useRef, useEffect } from 'react'

import dotIcon from '@img/benefit/dotIcon.svg'
import usePreSettlementEnabled from '../../js/hooks/usePreSettlementEnabled'

import '../../styles/payInfo/FooterPayInfo.css'

export default function FooterPayInfo() {
  const preSettlementEnabled = usePreSettlementEnabled()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [openToLeft, setOpenToLeft] = useState(false)
  const detailWrapRef = useRef(null)

  const openModal = () => {
    // 버튼 중간점 우측에 모달을 펼칠 공간이 부족하면 좌측으로 표시
    const wrap = detailWrapRef.current
    if (wrap) {
      const rect = wrap.getBoundingClientRect()
      const midpoint = rect.left + rect.width / 2
      // .payInfo-infoModal width: 60vw (모바일) / 225px (태블릿 이상, min-width 690px)
      const modalWidth = window.innerWidth >= 690 ? 225 : window.innerWidth * 0.6
      setOpenToLeft(midpoint + modalWidth > window.innerWidth)
    }
    setIsModalOpen(true)
  }

  useEffect(() => {
    if (!isModalOpen) return

    const handleClickOutside = (e) => {
      if (detailWrapRef.current && !detailWrapRef.current.contains(e.target)) {
        setIsModalOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isModalOpen])

  return (
    <div className='payInfo-noticeSection'>
      <p className='payInfo-noticeTitle'>결제 설정</p>
      <div className='payInfo-noticeList'>
        <div className='payInfo-notice'>
          <img className='payInfo-noticeIcon' src={dotIcon} alt="" />
          <p className='payInfo-noticeText'>선택하신 납부일에 임대인 계좌로 송금돼요.</p>
        </div>
        <div className='payInfo-notice'>
          <img className='payInfo-noticeIcon' src={dotIcon} alt="" />
          <p className='payInfo-noticeText'>결제 취소는 납부일 전날 23:00까지 가능해요. 납부일 당일 결제·송금 건은 취소할 수 없어요.</p>
        </div>
        {preSettlementEnabled ? (
        <div className='payInfo-notice'>
          <img className='payInfo-noticeIcon' src={dotIcon} alt="" />
          <p className='payInfo-noticeText'>납부일에 임박해 결제하면 선정산이 적용돼 수수료가 올라갈 수 있어요. <span className='payInfo-detailWrap' ref={detailWrapRef}><button type='button' className='detail' onClick={() => (isModalOpen ? setIsModalOpen(false) : openModal())}>자세히 보기</button>{isModalOpen && (
            <div className={`payInfo-infoModal${openToLeft ? ' payInfo-infoModal--left' : ''}`}>
              <p className='payInfo-modalTitle'>선정산 수수료는 이럴 때 부과해요</p>
              <div className='payInfo-modalContent'>
                <p className='payInfo-modalText'>- 결제 당일 임대인 계좌로 당일 송금되는 경우</p>
                <p className='payInfo-modalText'>- 납부일이 주말·공휴일·연휴인데, 그 직전에 결제해서 미리 정산할 영업일이 없는 경우</p>
              </div>
            </div>
          )}</span></p>
        </div>
        ) : (
          <div className='payInfo-notice'>
            <img className='payInfo-noticeIcon' src={dotIcon} alt="" />
            <p className='payInfo-noticeText'>납부일 당일, 그리고 납부일까지 은행 영업일이 없는 주말·공휴일에는 결제할 수 없어요. 납부일 전 영업일까지 결제해 주세요.</p>
          </div>
        )}
      </div>
    </div>
  )
}
