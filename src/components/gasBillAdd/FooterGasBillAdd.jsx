import React, { useState } from 'react'

import dotIcon from '@img/benefit/dotIcon.svg'
import ToastFail from '../_common/ToastFail'
import '../../styles/gasBillAdd/FooterGasBillAdd.css'

export default function FooterGasBillAdd({ isValid, onSubmit, onLoadingComplete }) {
  const [isLoading, setIsLoading] = useState(false)
  const [isNavigating, setIsNavigating] = useState(false)
  const [failTrigger, setFailTrigger] = useState(0)

  const handleSubmit = async () => {
    if (isLoading || isNavigating) return
    setIsLoading(true)
    try {
      await onSubmit?.()
      setIsLoading(false)
      setIsNavigating(true)
      await onLoadingComplete?.()
    } catch (e) {
      setIsLoading(false)
      setIsNavigating(false)
      setFailTrigger((prev) => prev + 1)
    }
  }

  return (
    <div className='gasBillAdd-footer'>
      <p className='gasBillAdd-noticeTitle'>정확도를 높이는 팁</p>
      <div className='gasBillAdd-noticeList'>
        <div className='gasBillAdd-notice'>
          <img className='gasBillAdd-noticeIcon' src={dotIcon} alt='' />
          <p className='gasBillAdd-noticeText'>
            관리비 고지서에 있는 '도시가스' 또는 '난방비' 항목의 금액을 그대로 입력해 주세요.
          </p>
        </div>
      </div>
      <button
        className={`gasBillAdd-button ${isValid ? 'active' : ''} ${isLoading ? 'loading' : ''}`}
        disabled={!isValid || isLoading || isNavigating}
        onClick={handleSubmit}
      >
        {isLoading ? (
          <>
            <span className='button-spinner' />
            <span>분석 중입니다</span>
          </>
        ) : isNavigating ? (
          '페이지 이동 중'
        ) : (
          '다음 달 요금 예측하기'
        )}
      </button>

      <ToastFail trigger={failTrigger} text={'예측 저장에 실패했어요. 다시 시도해 주세요.'} />
    </div>
  )
}
