import { useState, useEffect, useRef } from 'react'
import { flushSync } from 'react-dom'
import Banner from './Banner'
import BannerInit from './BannerInit'
import BannerLast from './BannerLast'
import ToastFail from '../_common/ToastFail'
import BannerGroupSkeleton from './BannerGroupSkeleton'
import imgChevronRightBlue from '@img/home/chevron-right-blue.svg'
import { getContracts, getDraftRent, mapAliasToCategory } from '../../js/apis/contracts/contracts'
import { touchSlide } from '../../js/funtions/animation/slideTransition'
import { getMinFeeRateFromStorage } from '../../js/funtions/minFeeRate'
import { formatNumberWithComma } from '../../js/funtions/format/currency'
import { sortHeroCards } from '../../js/funtions/heroCard'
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
    isRecurring: !!draft.secondData?.dateSelection?.autoDay,
    status: 'FORM_DRAFT',
    stateChangedAt: draft.updatedAt ?? null,
    category: mapAliasToCategory(draft.secondData?.addressSelection?.alias),
  }
}

export default function BannerGroup({ onOpenModal, minFeeRate: minFeeRateFromHome = null }) {
  const [addresses, setAddresses] = useState(null)
  const [feeRate, setFeeRate] = useState(null)
  const [minFeeRateLocal, setMinFeeRateLocal] = useState(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [moveDirection, setMoveDirection] = useState(null) // 'left' | 'right' | null
  const [hasInteracted, setHasInteracted] = useState(false)
  const [toastTrigger, setToastTrigger] = useState(0)
  const [toastText, setToastText] = useState('')

  const handleShowToast = (text) => {
    setToastText(text)
    setToastTrigger((prev) => prev + 1)
  }

  const sliderRef = useRef(null)

  // api 호출
  useEffect(() => {
    let cancelled = false
    const fetchContracts = async () => {
      try {
        const [data, draft] = await Promise.all([
          getContracts(),
          getDraftRent().catch(() => null),
        ])
        if (cancelled) return
        const draftEntry = buildFormDraftEntry(draft)
        const merged = draftEntry ? [draftEntry, ...(data.addresses ?? [])] : (data.addresses ?? [])
        setAddresses(sortHeroCards(merged))
        setFeeRate(data.feeRate)
      } catch (error) {
        // 실패 시 스켈레톤이 영구히 남지 않도록 빈 상태(첫 결제 안내 배너)로 전환
        if (import.meta.env.DEV) console.debug('[BannerGroup] 계약 목록 조회 실패:', error)
        if (!cancelled) setAddresses([])
      }

      const cachedMinRate = getMinFeeRateFromStorage()
      if (typeof cachedMinRate === 'number' && !cancelled) {
        setMinFeeRateLocal(cachedMinRate)
      }
    }
    fetchContracts()
    return () => { cancelled = true }
  }, [])

  const hasPaid = addresses !== null && addresses.length > 0

  // 배너 개수 계산: 결제 O -> Banner들 + BannerLast, 결제 X -> BannerInit + BannerLast
  const totalBanners = hasPaid ? addresses.length + 1 : 2

  // hint 클래스 제거는 React가 담당. 직접 transform/animation 을 건드리면
  // 진행 중인 swipe-hint 애니메이션이 transform 을 덮어써 첫 스와이프가 무시됨.
  const stopHintAnimation = () => {
    setHasInteracted(true)
  }

  // swipe-hint 애니메이션 실행 중에는 애니메이션이 인라인 transform 을 덮어쓰므로,
  // hint 제거와 transform 변경이 같은 스타일 갱신에 묶이면 transition 이 발화하지
  // 않고 슬라이드가 순간이동함. hint 제거를 동기 커밋하고 리플로우를 강제해
  // transform 변경이 애니메이션 없는 상태에서 별도 스타일 갱신으로 일어나게 분리.
  const stopHintAnimationBeforeMove = () => {
    if (!hasInteracted) {
      flushSync(() => setHasInteracted(true))
      sliderRef.current?.getBoundingClientRect()
    }
  }

  const goToPrev = () => {
    if (currentIndex > 0) {
      stopHintAnimationBeforeMove()
      setMoveDirection('left')
      setCurrentIndex(currentIndex - 1)
      setTimeout(() => setMoveDirection(null), 400)
    }
  }

  const goToNext = () => {
    if (currentIndex < totalBanners - 1) {
      stopHintAnimationBeforeMove()
      setMoveDirection('right')
      setCurrentIndex(currentIndex + 1)
      setTimeout(() => setMoveDirection(null), 400)
    }
  }

  // 터치 슬라이드 이벤트 등록
  // addresses 로딩 전에는 슬라이더가 렌더되지 않아(sliderRef 가 null) 등록이 건너뛰어짐.
  // 로딩 후 totalBanners 가 그대로(계약 0~1건)여도 재등록되도록 로딩 여부를 deps 에 포함.
  const isLoaded = addresses !== null
  useEffect(() => {
    return touchSlide({
      el: sliderRef.current,
      onNext: goToNext,
      onPrev: goToPrev,
      onStart: stopHintAnimation, // 터치 시작 즉시 hint 종료 → transform 충돌 방지
    })
  }, [currentIndex, totalBanners, isLoaded])

  if (addresses === null) return <BannerGroupSkeleton />

  const isFirst = currentIndex === 0
  const isLast = currentIndex === totalBanners - 1

  // Home에서 갱신된 minFeeRate를 우선 사용 (로그인 직후 반영), 없으면 로컬 캐시/contracts
  const displayFeeRate = minFeeRateFromHome != null ? minFeeRateFromHome : minFeeRateLocal ?? feeRate

  return (
    <div className='home-banner-group'>
      <ToastFail trigger={toastTrigger} text={toastText} />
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
                  paymentId={addr.cancelRequiredPaymentId ?? addr.paymentId}
                  address={addr.address}
                  amount={addr.amount}
                  nextPayDate={addr.nextPayDate}
                  paymentDateLabel={addr.paymentDateLabel}
                  category={addr.category}
                  isRecurring={addr.isRecurring}
                  feeRate={displayFeeRate}
                  status={addr.cancelRequiredPaymentId ? 'TRANSFER_FAILED_UNCANCELLED' : addr.transferFailed ? 'TRANSFER_FAILED' : addr.status}
                  onShowToast={handleShowToast}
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
