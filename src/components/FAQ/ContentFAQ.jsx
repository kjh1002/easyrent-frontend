import { useState, useEffect } from 'react'

import arrowGray from '@img/home/chevron-right-gray.svg'

import { getFAQDetail } from '../../js/apis/counsel/FAQ'
import brand from '@brand'

import ContentFAQSkeleton from './ContentFAQSkeleton'

import '../../styles/FAQ/ContentFAQ.css'

export default function ContentFAQ({ id }) {
  const [faq, setFaq] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    const fetchFAQDetail = async () => {
      setLoading(true)
      try {
        const data = await getFAQDetail(id)
        if (cancelled) return
        setFaq(data)
      } catch (error) {
        if (import.meta.env.DEV) console.debug('[ContentFAQ] FAQ 상세 조회 실패:', error)
        if (cancelled) return
        setFaq(null)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    fetchFAQDetail()
    return () => { cancelled = true }
  }, [id])

  if (loading) return <ContentFAQSkeleton />
  if (!faq) return null

  return (
    <div className='FAQ-content'>
      <div className='content-title'>
        <p className='title-question'>{faq.title}</p>
        <p className='title-type'>{faq.categoryName}</p>
      </div>
      <div className='content-answer'>
        <pre className='answer-text'>{faq.content}</pre>
      </div>
      <a className='content-counsel' href={brand.contact.kakaoChannelUrl}>
        <div className='counsel-text'>
          <p className='text-title'>더 궁금한 점이 있으신가요?</p>
          <p className='text-description'>고객센터로 1:1 카카오톡 상담으로 친절하게 답변드리겠습니다</p>
        </div>
        <img className='counsel-icon' src={arrowGray} alt="" />
      </a>
    </div>
  )
}
