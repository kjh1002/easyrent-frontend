import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import brand from '@brand'

import HeaderSimple from '../components/_common/HeaderSimple'
import iconAi from '@img/lottoRent/iconAi.svg'
import iconDot from '@img/lottoRent/iconDot.svg'
import iconLoading from '@img/lottoRent/iconLoading.svg'
import iconSparkleDark from '@img/lottoRent/iconSparkleDark.svg'
import imageHero from '@img/lottoRent/heroLottoRent.webp'
import ToastFail from '../components/_common/ToastFail'

import { createRound } from '../js/apis/lottoRent/lottoRent'

import '../styles/lottoRent/LottoRent.css'

const STEP = {
  INTRO: 'intro',
  LOADING: 'loading',
}

const LOADING_MESSAGES = [
  '월세 납부 패턴을 기반으로 계산 중...',
  `${brand.shortName}님의 운세 보는 중...`,
  '내 집 마련을 위한 로또 번호 생성 중...',
  '월세 탈출 로또 번호 생성 중...',
  '1등 당첨되는 로또 번호 생성 중...',
]

// 메시지 1개당 노출 시간. 5개 메시지가 모두 한 번씩은 보이도록 MIN_LOADING_MS 를 산출.
const MESSAGE_INTERVAL_MS = 700
const MIN_LOADING_MS = MESSAGE_INTERVAL_MS * 5 // 3500ms

export default function LottoRent() {
  const navigate = useNavigate()
  const location = useLocation()
  // 결과 화면의 "다시 뽑기"로 진입할 때 곧장 로딩부터 시작
  const autoStart = location.state?.autoGenerate === true
  const [step, setStep] = useState(autoStart ? STEP.LOADING : STEP.INTRO)
  const [messageIndex, setMessageIndex] = useState(0)
  const [failTrigger, setFailTrigger] = useState(0)

  useEffect(() => {
    if (step !== STEP.LOADING) return

    let cancelled = false
    const messageId = setInterval(() => {
      setMessageIndex((i) => (i + 1) % LOADING_MESSAGES.length)
    }, MESSAGE_INTERVAL_MS)

    const start = Date.now()
    createRound()
      .then((result) => {
        if (cancelled) return
        const elapsed = Date.now() - start
        const wait = Math.max(0, MIN_LOADING_MS - elapsed)
        setTimeout(() => {
          if (cancelled) return
          navigate('/lottorent/result', { state: { result }, replace: true })
        }, wait)
      })
      .catch((err) => {
        if (cancelled) return
        setFailTrigger((prev) => prev + 1)
        setStep(STEP.INTRO)
      })

    return () => {
      cancelled = true
      clearInterval(messageId)
    }
  }, [step, navigate])

  const handleBack = () => {
    navigate('/')
  }

  const handleGenerate = () => {
    if (step === STEP.LOADING) return
    setMessageIndex(0)
    setStep(STEP.LOADING)
  }

  const isLoading = step === STEP.LOADING

  return (
    <>
      <HeaderSimple title='월세 로또' onBack={handleBack} />

      <div className='lottoRent'>
        <section className='lottoRent-intro'>
          <p className='intro-title'>AI 번호 추천</p>
          <p className='intro-description'>{`${brand.shortName} AI가 이번주 행운의\n로또 번호 5줄을 추천해드려요.`}</p>
        </section>

        <div className='lottoRent-hero'>
          {isLoading ? (
            <div className='hero-loading'>
              <img className='loading-sparkle' src={iconSparkleDark} alt='' />
              <p key={messageIndex} className='loading-text'>{LOADING_MESSAGES[messageIndex]}</p>
            </div>
          ) : (
            <img src={imageHero} alt='월세 로또' className='hero-image' />
          )}
        </div>

        <button
          className={`lottoRent-button${isLoading ? ' loading' : ''}`}
          onClick={handleGenerate}
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <img className='button-icon spinning' src={iconLoading} alt='' />
              <span className='button-text'>AI 번호 생성 중</span>
            </>
          ) : (
            <>
              <img className='button-icon' src={iconAi} alt='' />
              <span className='button-text'>AI 번호 생성하기</span>
            </>
          )}
        </button>

        <div className='lottoRent-disclaimer'>
          <p className='disclaimer-heading'>본 기능은</p>
          <ul className='disclaimer-list'>
            <li className='disclaimer-item'>
              <img className='item-dot' src={iconDot} alt='' />
              <span className='item-text'>재미를 위한 랜덤 번호 생성기이며, 당첨을 보장하지 않습니다.</span>
            </li>
            <li className='disclaimer-item'>
              <img className='item-dot' src={iconDot} alt='' />
              <span className='item-text'>로또 구매는 개인의 판단에 따라 신중하게 결정해주세요.</span>
            </li>
          </ul>
        </div>
      </div>

      <ToastFail trigger={failTrigger} text={'번호 생성에 실패했어요. 다시 시도해 주세요.'} />
    </>
  )
}
