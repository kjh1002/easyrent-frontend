import { useEffect, useState } from 'react'
import '../../styles/pay/FeePay.css'
import { getMinFeeRateFromStorage } from '../../js/funtions/minFeeRate'
import { formatFeePercent } from '../../js/funtions/format/currency'

const formatCurrency = (amount) => {
  return amount.toLocaleString('ko-KR') + '원'
}

export default function FeePay({ onOpenModal }) {
  const [minFeeRate, setMinFeeRate] = useState(null)

  useEffect(() => {
    const cached = getMinFeeRateFromStorage()
    if (typeof cached === 'number') {
      setMinFeeRate(cached)
    }
  }, [])

  const rate = typeof minFeeRate === 'number' ? minFeeRate : 1.95

  const calcFee = (baseAmount) => {
    return Math.floor(baseAmount * (rate / 100))
  }

  return (
    <div className='pay-fee'>
      <p className='fee-title'>수수료</p>
      <div className='fee-content'>
        <div className='content-title'>
          <div className='title-header'>
            <p className='header-info'>나의 최소 수수료율</p>
            <div className='header-badge' onClick={onOpenModal}>
              <p className='badge-text'>내 수수료 계산해보기</p>
            </div>
          </div>
          <p className='title-rate'>{formatFeePercent(rate)}%</p>
        </div>

        <hr className='content-divider' />
        
        <div className='content-example'>
          <div className='example-container'>
            <p className='container-situation'>50만원 결제 시</p>
            <p className='container-price'>{formatCurrency(calcFee(500000))}</p>
          </div>
          <div className='example-container'>
            <p className='container-situation'>100만원 결제 시</p>
            <p className='container-price'>{formatCurrency(calcFee(1000000))}</p>
          </div>
          <div className='example-container'>
            <p className='container-situation'>내 월세 결제 시</p>
            <p className='container-price highlight'>??? 원</p>
          </div>
        </div>
        <div className='content-info'>
          <p className='info-title'>월세를 등록하고 내 수수료를 확인해 보세요</p>
          <p className='info-description'>쿠폰을 사용하면 수수료를 낮출 수 있어요</p>
        </div>
      </div>
    </div>
  )
}
