import { useState, useEffect, useRef } from 'react'
import Banner from './Banner'
import BannerInit from './BannerInit'
import BannerLast from './BannerLast'
import imgChevronRightBlue from '@img/home/chevron-right-blue.svg'
import { getContracts, getDraftRent } from '../../js/apis/contracts/contracts'
import { touchSlide } from '../../js/funtions/animation/slideTransition'
import { getMinFeeRateFromStorage } from '../../js/funtions/minFeeRate'
import { formatNumberWithComma } from '../../js/funtions/format/currency'
import '../../styles/home/Banner.css'

// ContractDraft(다단계 폼 임시저장) 합성 entry 식별용 sentinel. Banner buttonLink 가 이 값을 보고 /pay/contract 로 라우팅.
const FORM_DRAFT_ID = 'form-draft'

const buildFormDraftEntry = (draft) => {
  if (!draft) return null
  const rentStr = draft.firstData?.rent ?? ''
  const formattedAmount = rentStr ? formatNumberWithComma(String(rentStr)) : ''
  return {
    id: FORM_DRAFT_ID,
    address: draft.secondData?.addressSelection?.address?.title ?? '',
    amount: formattedAmount,
    amountNumber: 0,
    nextPayDate: '',
    paymentDateLabel: '',
    isCorporate: !!draft.thirdData?.nameData?.isCorporation,
    isRecurring: !!draft.secondData?.dateSelection?.autoDay,
    status: 'DRAFT',
    category: null,
  }
}

export default function BannerGroup({ onOpenModal, minFeeRate: minFeeRateFromHome = null }) {
  const [addresses, setAddresses] = useState(null)
  const [feeRate, setFeeRate] = useState(null)
  const [minFeeRateLocal, setMinFeeRateLocal] = useState(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [moveDirection, setMoveDirection] = useState(null) // 'left' | 'right' | null
  const [hasInteracted, setHasInteracted] = useState(false)

  const sliderRef = useRef(null)

  // api 호출
  useEffect(() => {
    const fetchContracts = async () => {
      const [data, draft] = await Promise.all([
        getContracts(),
        getDraftRent().catch(() => null),
      ])
      const draftEntry = buildFormDraftEntry(draft)
      const merged = draftEntry ? [draftEntry, ...(data.addresses ?? [])] : (data.addresses ?? [])
      setAddresses(merged)
      setFeeRate(data.feeRate)

      const cachedMinRate = getMinFeeRateFromStorage()
      if (typeof cachedMinRate === 'number') {
        setMinFeeRateLocal(cachedMinRate)
      }
    }
    fetchContracts()
  }, [])

  const hasPaid = addresses !== null && addresses.length > 0

  // 배너 개수 계산: 결제 O -> Banner들 + BannerLast, 결제 X -> BannerInit + BannerLast
  const totalBanners = hasPaid ? addresses.length + 1 : 2

  const stopHintAnimation = () => {
    if (!hasInteracted && sliderRef.current) {
      sliderRef.current.style.animation = 'none'
      sliderRef.current.style.transform = 'translateX(0)'
      // reflow 강제
      void sliderRef.current.offsetHeight
      sliderRef.current.style.animation = ''
      sliderRef.current.style.transform = ''
    }
    setHasInteracted(true)
  }

  const goToPrev = () => {
    if (currentIndex > 0) {
      stopHintAnimation()
      setMoveDirection('left')
      setCurrentIndex(currentIndex - 1)
      setTimeout(() => setMoveDirection(null), 400)
    }
  }

  const goToNext = () => {
    if (currentIndex < totalBanners - 1) {
      stopHintAnimation()
      setMoveDirection('right')
      setCurrentIndex(currentIndex + 1)
      setTimeout(() => setMoveDirection(null), 400)
    }
  }

  // 터치 슬라이드 이벤트 등록
  useEffect(() => {
    return touchSlide({
      el: sliderRef.current,
      onNext: goToNext,
      onPrev: goToPrev,
    })
  }, [currentIndex, totalBanners])

  if (addresses === null) return null

  const isFirst = currentIndex === 0
  const isLast = currentIndex === totalBanners - 1

  // Home에서 갱신된 minFeeRate를 우선 사용 (로그인 직후 반영), 없으면 로컬 캐시/contracts
  const displayFeeRate = minFeeRateFromHome != null ? minFeeRateFromHome : minFeeRateLocal ?? feeRate

  return (
    <div className='home-banner-group'>
      <div
        className={`banner-slider ${!hasInteracted ? 'hint' : ''}`}
        ref={sliderRef}
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {hasPaid ? (
          <>
            {addresses.map((addr) => (
              <div className='banner-slide' key={addr.id}>
                <Banner
                  addressId={addr.id}
                  paymentId={addr.paymentId}
                  address={addr.address}
                  amount={addr.amount}
                  nextPayDate={addr.nextPayDate}
                  paymentDateLabel={addr.paymentDateLabel}
                  isCorporate={addr.isCorporate}
                  isRecurring={addr.isRecurring}
                  feeRate={displayFeeRate}
                  status={addr.status}
                />
              </div>
            ))}
            <div className='banner-slide'>
              <BannerLast onOpenModal={onOpenModal} hasPaid={hasPaid} />
            </div>
          </>
        ) : (
          <>
            <div className='banner-slide'>
              <BannerInit onOpenModal={onOpenModal} feeRate={displayFeeRate} />
            </div>
            <div className='banner-slide'>
              <BannerLast onOpenModal={onOpenModal} hasPaid={hasPaid} />
            </div>
          </>
        )}
      </div>

      <button
        className={`banner-arrow left ${isFirst ? 'hidden' : ''} ${moveDirection === 'left' ? 'moving' : ''}`}
        onClick={goToPrev}
        disabled={isFirst}
      >
        <img src={imgChevronRightBlue} alt='이전' className='arrow-icon' />
      </button>

      <button
        className={`banner-arrow right ${isLast ? 'hidden' : ''} ${moveDirection === 'right' ? 'moving' : ''}`}
        onClick={goToNext}
        disabled={isLast}
      >
        <img src={imgChevronRightBlue} alt='다음' className='arrow-icon' />
      </button>
    </div>
  )
}
