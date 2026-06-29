import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

import { slideTransition } from '../../js/funtions/animation/slideTransition'

import HeaderSimple from '../_common/HeaderSimple'
import imageIntro1 from '@img/moneyCalc/introMoneyCalc1.webp'
import imageIntro2 from '@img/moneyCalc/introMoneyCalc2.webp'
import imageIntro3 from '@img/moneyCalc/introMoneyCalc3.webp'

import '../../styles/moneyCalc/IntroMoneyCalc.css'

const steps = [
  {
    title: '내 진짜 월급,\n정확히 얼마일까요?',
    description: '숨만 쉬어도 나가는 고정지출을 빼고\n내가 진짜 쓸 수 있는 돈을 계산해보세요',
    image: imageIntro1,
  },
  {
    title: 'AI가 분석해주는\n나만의 소비 패턴',
    description: '입력된 데이터를 바탕으로 소비를 분석하고\n비율에 맞는 건강한 지출 계획을 세워드려요',
    image: imageIntro2,
  },
  {
    title: '남은 여유 자금으로\n맞춤형 적금 찾기',
    description: '여유 자금에 딱 맞는 금리 높은 적금을\n추천받고 바로 가입해보세요',
    image: imageIntro3,
  },
]

export default function IntroMoneyCalc({ onComplete }) {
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

      <div className='moneyCalc-intro' ref={contentRef}>
        <div className='intro-text'>
          <p className='text-title'>{current.title}</p>
          <p className='text-description'>{current.description}</p>
        </div>

        <div className='intro-image'>
          <img src={current.image} alt='돈 계산기 이미지' />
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
