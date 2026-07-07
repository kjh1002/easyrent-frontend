import { useEffect, useMemo, useState } from 'react'

import iconBack from '@img/signUp/iconBack.svg'
import savingsBg from '@img/moneyCalc/savingsBg.svg'

import { getSavingsProducts } from '../../js/apis/moneyCalc/moneyCalc'

import '../../styles/_common/HeaderSimple.css'
import '../../styles/moneyCalc/SavingsListMoneyCalc.css'

const FILTERS = [
  { key: 'maxRate', label: '최고 금리 순' },
  { key: 'baseRate', label: '기본 금리 높은 순' },
  { key: 'all', label: '전체보기' },
]

const DEFAULT_TERM = 12

export default function SavingsListMoneyCalc({ availableMonthly = 0, onBack }) {
  const [activeFilter, setActiveFilter] = useState('maxRate')
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)
    const sort = activeFilter === 'baseRate' ? 'baseRate' : 'maxRate'
    const term = activeFilter === 'all' ? undefined : DEFAULT_TERM
    getSavingsProducts({ term, sort, limit: 20 })
      .then((data) => {
        if (cancelled) return
        setProducts(data)
      })
      .catch((e) => {
        if (cancelled) return
        setError(e)
        setProducts([])
      })
      .finally(() => {
        if (cancelled) return
        setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [activeFilter])

  // 1년 누적 (단리 가정, 첫 상품의 maxRate 기준)
  const maxYearlyAmount = useMemo(() => {
    const top = products[0]
    if (!top || !availableMonthly) return 0
    return Math.floor(availableMonthly * 12 * (1 + top.maxRate / 100))
  }, [products, availableMonthly])

  return (
    <div className='savingsListMoneyCalc'>
      <header className='headerSimple savingsListMoneyCalc-header'>
        <button className='headerSimple-back' onClick={onBack}>
          <img className='back-image' src={iconBack} alt='뒤로가기' />
        </button>
        <div className='headerSimple-title'>
          <span className='title-text'>맞춤 적금 찾기</span>
        </div>
      </header>

      <main className='savingsListMoneyCalc-scroll'>
        <section className='savingsListMoneyCalc-hero'>
          <img className='hero-watermark' src={savingsBg} alt='' aria-hidden='true' />
          <div className='hero-chip'>
            <span>매월 여유자금 {availableMonthly.toLocaleString()}원으로</span>
          </div>
          <h1 className='hero-headline'>
            가장 유리한 금리의{'\n'}적금 상품을 모아봤어요
          </h1>
          {maxYearlyAmount > 0 && (
            <div className='hero-banner'>
              <p className='banner-sub'>최고 금리 적용시 1년 뒤</p>
              <p className='banner-main'>최대 {maxYearlyAmount.toLocaleString()}원</p>
            </div>
          )}
        </section>

        <section className='savingsListMoneyCalc-filters'>
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type='button'
              className={`filter-chip${activeFilter === f.key ? ' is-active' : ''}`}
              onClick={() => setActiveFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </section>

        {loading && (
          <div className='savingsListMoneyCalc-loading'>
            <span className='savingsListMoneyCalc-spinner' role='status' aria-label='불러오는 중' />
          </div>
        )}
        {!loading && error && (
          <p className='savingsListMoneyCalc-status'>상품 목록을 불러올 수 없어요.</p>
        )}
        {!loading && !error && products.length === 0 && (
          <p className='savingsListMoneyCalc-status'>표시할 상품이 없어요.</p>
        )}

        {!loading && products.length > 0 && (
          <ul className='savingsListMoneyCalc-list'>
            {products.map((product) => (
              <li key={product.id} className='product-card'>
                <div className='product-head'>
                  <div className='product-name'>
                    <p className='name-bank'>{product.bank}</p>
                    <p className='name-product'>{product.name}</p>
                  </div>
                  <div className='product-rate'>
                    <p className='rate-label'>최고 연</p>
                    <p className='rate-value'>{product.maxRate.toFixed(1)}%</p>
                  </div>
                </div>
                <div className='product-tags'>
                  <span className='tag tag--base'>기본 {product.baseRate.toFixed(1)}%</span>
                  {[...(product.tags ?? [])]
                    .sort((a, b) => Number(b.includes('우대조건')) - Number(a.includes('우대조건')))
                    .map((tag) => (
                      <span key={tag} className='tag tag--hash'>#{tag}</span>
                    ))}
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className='savingsListMoneyCalc-notice'>
          <p className='notice-title'>본 정보는</p>
          <ul className='notice-list'>
            <li>
              <span className='notice-dot' />
              <span>금융감독원 금융상품통합비교공시를 기반으로 합니다.</span>
            </li>
            <li>
              <span className='notice-dot' />
              <span>실제 상품의 금리 및 조건은 각 금융회사에서 확인하시기 바랍니다.</span>
            </li>
          </ul>
        </div>
      </main>
    </div>
  )
}
