import { useState, useEffect } from 'react'
import cardBg from '@img/benefit/cardBg.svg'
import { getUserFee } from '../../js/apis/user/fee'
import useAnimatedNumber from '../../js/hooks/useAnimatedNumber'

import '../../styles/coupon/Fee.css'

import usePreSettlementEnabled from '../../js/hooks/usePreSettlementEnabled'
import { formatFeePercent } from '../../js/funtions/format/currency'

export default function Fee({ finalFeeRate = 2.9, hasCoupon = false }) {
  const preSettlementEnabled = usePreSettlementEnabled()
  const displayRate = useAnimatedNumber(finalFeeRate, 300, 2)

  return (
    <div className='coupon-fee'>
      <img className='fee-bg' src={cardBg} alt='' />
      <div className='fee-feeCard'>
        <div className='feeCard-info'>
          <p className='info-label'>현재 나의 수수료</p>
          <p className='info-value'>{formatFeePercent(displayRate)}%</p>
        </div>
        <span className='feeCard-description'>
          {hasCoupon ? '쿠폰 할인이 적용된 수수료예요' : preSettlementEnabled ? '일반정산 기본 수수료예요 (선정산은 +1.0%p)' : '기본 수수료예요'}
        </span>
      </div>
    </div>
  )
}
