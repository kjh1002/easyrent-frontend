import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

import { slideTransition } from '../../js/funtions/animation/slideTransition'

import HeaderSimple from '../_common/HeaderSimple'
import imageIntro1 from '@img/gasBill/introGasBill1.webp'
import imageIntro2 from '@img/gasBill/introGasBill2.webp'
import imageIntro3 from '@img/gasBill/introGasBill3.webp'

import '../../styles/gasBillAdd/IntroGasBillAdd.css'

const steps = [
  {
    title: '최근 3개월 요금으로\n다음 달 가스비 예측',
    description: '관리비 고지서의 가스비만 입력하면\n다음 달 예상 청구액을 알려드려요.',
    image: imageIntro1,
  },
  {
    title: '한눈에 보는\n우리집 가스비 흐름',
    description: '과거 요금과 비교하여 가스비가\n늘었는지 줄었는지 확인해 보세요.',
    image: imageIntro2,
  },
  {
    title: '새어나가는 가스비\n잡아주는 절약 팁',
    description: '우리집 환경에 딱 맞는 실질적인\n가스비 절약 팁을 알려드려요.',
    image: imageIntro3,
  },
]

export default function IntroGasBillAdd({ onComplete }) {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const contentRef = useRef(null)
  const isLastStep = step === steps.length - 1
  const current = steps[step]

  const animateTransition = (newStep, dir) => {
    if (isAnimating) return
    setIsAnimating(true)

    slideTransition({
      contentRef,
      direction: dir,
      onMidpoint: () => setStep(newStep),
      onComplete: () => setIsAnimating(false),
    })
  }

  const handleBack = () => {
    if (step > 0)
      animateTransition(step - 1, 'back')
    else
      navigate('/')
  }

  const handleComplete = () => {
    if (isAnimating) return
    setIsAnimating(true)

    slideTransition({
      contentRef,
      direction: 'next',
      onMidpoint: () => onComplete(),
    })
  }

  const handleNext = () => {
    if (isLastStep)
      handleComplete()
    else
      animateTransition(step + 1, 'next')
  }

  return (
    <>
      <HeaderSimple onBack={handleBack} onSkip={handleComplete} />

      <div className='gasBillAdd-intro'>
        <div className='intro-content' ref={contentRef}>
          <div className='intro-text'>
            <p className='text-title'>{current.title}</p>
            <p className='text-description'>{current.description}</p>
          </div>

          <div className='intro-image'>
            <img src={current.image} alt='가스비 예측 이미지' />
          </div>
        </div>

        <div className='intro-footer'>
          <div className='footer-indicator'>
            {steps.map((_, i) => (
              <span key={i} className={`indicator-circle${i === step ? ' active' : ''}`}></span>
            ))}
          </div>
          <button className='footer-button' onClick={handleNext}>
            {isLastStep ? '시작하기' : '다음'}
          </button>
        </div>
      </div>
    </>
  )
}
