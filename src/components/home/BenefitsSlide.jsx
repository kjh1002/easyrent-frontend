import { useState, useEffect, useRef } from 'react'
import brand from '@brand'
import { getBenefits } from '../../js/apis/ad/notification'
import { autoSlide, touchSlide, slideTransition } from '../../js/funtions/animation/slideTransition'
import '../../styles/home/BenefitsSlide.css'
import { resolveAdIcon } from '../../js/funtions/adIcon'
import BenefitsSlideSkeleton from './BenefitsSlideSkeleton'

export default function BenefitsSlide() {
  // null: 로딩 중 / []: 혜택 없음
  const [benefits, setBenefits] = useState(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const contentRef = useRef(null)
  const sliderRef = useRef(null)
  const autoSlideCleanupRef = useRef(null)

  useEffect(() => {
    let cancelled = false
    const fetchBenefits = async () => {
      try {
        const data = await getBenefits()
        if (!cancelled) setBenefits(Array.isArray(data) ? data : [])
      } catch (error) {
        if (import.meta.env.DEV) console.debug('[BenefitsSlide] 혜택 조회 실패:', error)
        if (!cancelled) setBenefits([])
      }
    }
    fetchBenefits()
    return () => { cancelled = true }
  }, [])

  const startAutoSlide = (length) => {
    if (autoSlideCleanupRef.current) autoSlideCleanupRef.current()
    autoSlideCleanupRef.current = autoSlide({
      contentRef,
      length,
      onNext: () => setCurrentIndex(prev => (prev + 1) % length),
      interval: 5000,
    })
  }

  const benefitCount = benefits?.length ?? 0

  useEffect(() => {
    if (benefitCount === 0) return
    startAutoSlide(benefitCount)
    return () => autoSlideCleanupRef.current?.()
  }, [benefitCount])

  useEffect(() => {
    if (benefitCount === 0) return

    return touchSlide({
      el: sliderRef.current,
      onNext: () => {
        slideTransition({
          contentRef,
          direction: 'next',
          onMidpoint: () => setCurrentIndex(prev => (prev + 1) % benefits.length),
        })
        startAutoSlide(benefitCount)
      },
      onPrev: () => {
        slideTransition({
          contentRef,
          direction: 'back',
          onMidpoint: () => setCurrentIndex(prev => (prev - 1 + benefits.length) % benefits.length),
        })
        startAutoSlide(benefitCount)
      },
    })
  }, [benefitCount])

  if (benefits === null) return <BenefitsSlideSkeleton />

  const benefit = benefits[currentIndex]

  if (!benefit) return null

  return (
    <div className='home-benefitsSlide'>
      <div className='benefits-header'>
        <p className='header-title'>{brand.shortName}를 이용하면 이게 좋아요</p>
      </div>
      <div className='benefits-slider' ref={sliderRef}>
        <div className='benefits-card' ref={contentRef}>
          <div className='card-main'>
            <img src={resolveAdIcon(benefit.iconUrl)} alt='' className='card-icon' />
            <div className='card-text'>
              <p className='text-title'>{benefit.title}</p>
              <p className='text-description'>{benefit.description}</p>
            </div>
          </div>
          <div className='card-tail'>
            <p className='tail-text'>
              <span className='highlight'>{currentIndex + 1}</span> / {benefits.length}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
