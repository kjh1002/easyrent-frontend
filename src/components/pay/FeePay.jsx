import { useEffect, useState } from 'react'
import '../../styles/pay/FeePay.css'
import { getMinFeeRateFromStorage, refreshMinFeeRate } from '../../js/funtions/minFeeRate'
import { calcPaymentFee } from '../../js/funtions/paymentFee'
import usePreSettlementEnabled from '../../js/hooks/usePreSettlementEnabled'
import { formatFeePercent } from '../../js/funtions/format/currency'

const formatCurrency = (amount) => {
  return amount.toLocaleString('ko-KR') + '원'
}

export default function FeePay({ onOpenModal }) {
  const preSettlementEnabled = usePreSettlementEnabled()
  const [minFeeRate, setMinFeeRate] = useState(null)

  useEffect(() => {
    const cached = getMinFeeRateFromStorage()
    if (typeof cached === 'number') {
      setMinFeeRate(cached)
      return
    }
    // 캐시가 없으면(첫 진입·캐시 키 변경 직후) 서버에서 다시 계산 — 비로그인이면 기본 요율 표시
    refreshMinFeeRate().then(setMinFeeRate).catch(() => {})
  }, [])

  const rate = typeof minFeeRate === 'number' ? minFeeRate : 2.9

  // 일반정산 기준 수수료(부가세 별도) — 결제 화면과 같은 반올림
  const calcFee = (baseAmount) => calcPaymentFee({ rent: baseAmount, feeRate: rate }).fee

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
            <p className='container-situation'>50만원 결제 시 (부가세 별도)</p>
            <p className='container-price'>{formatCurrency(calcFee(500000))}</p>
          </div>
          <div className='example-container'>
            <p className='container-situation'>100만원 결제 시 (부가세 별도)</p>
            <p className='container-price'>{formatCurrency(calcFee(1000000))}</p>
          </div>
          <div className='example-container'>
            <p className='container-situation'>내 월세 결제 시</p>
            <p className='container-price highlight'>??? 원</p>
          </div>
        </div>
        <div className='content-info'>
          <p className='info-title'>월세를 등록하고 내 수수료를 확인해 보세요</p>
          {preSettlementEnabled && <p className='info-description'>일반정산 기준이며, 선정산은 1.0%p가 추가돼요</p>}
          <p className='info-description'>쿠폰을 사용하면 수수료를 낮출 수 있어요</p>
        </div>
      </div>
    </div>
  )
}
