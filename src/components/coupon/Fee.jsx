import { useState, useEffect } from 'react'
import cardBg from '@img/benefit/cardBg.svg'
import { getUserFee } from '../../js/apis/user/fee'
import useAnimatedNumber from '../../js/hooks/useAnimatedNumber'

import '../../styles/coupon/Fee.css'

import { formatFeePercent } from '../../js/funtions/format/currency'

export default function Fee({ finalFeeRate = 1.95 }) {
  const displayRate = useAnimatedNumber(finalFeeRate, 300, 2)

  return (
    <div className='coupon-fee'>
      <img className='fee-bg' src={cardBg} alt='' />
      <div className='fee-feeCard'>
        <div className='feeCard-info'>
          <p className='info-label'>현재 나의 수수료</p>
          <p className='info-value'>{formatFeePercent(displayRate)}%</p>
        </div>
        <span className='feeCard-description'>쿠폰 적용으로 수수료를 낮춰보세요</span>
      </div>
    </div>
  )
}
