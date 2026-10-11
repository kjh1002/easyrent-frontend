import { useState, useEffect } from 'react'

import arrowGray from '@img/home/chevron-right-gray.svg'

import { getFAQList } from '../../js/apis/counsel/FAQ'
import ListFAQSkeleton from './ListFAQSkeleton'

import '../../styles/counsel/ListFAQ.css'
import { Link } from 'react-router-dom'

export default function ListFAQ() {
  // null = 불러오는 중, [] = FAQ 없음
  const [faqList, setFaqList] = useState(null)

  useEffect(() => {
    let cancelled = false
    const fetchFAQList = async () => {
      let data = []
      try {
        data = await getFAQList()
      } catch (error) {
        if (import.meta.env.DEV) console.debug('[ListFAQ] FAQ 목록 조회 실패:', error)
      }
      if (cancelled) return
      setFaqList(data ?? [])
    }
    fetchFAQList()
    return () => { cancelled = true }
  }, [])

  if (faqList === null) return <ListFAQSkeleton />

  return (
    <div className='counsel-FAQ'>
      <p className='FAQ-title'>자주 묻는 질문</p>
      <div className='FAQ-questionList'>
        {faqList.map((faq) => (
          <Link className='questionList-question' to={`./FAQ/${faq.id}`} key={faq.id}>
            <div className='question-text'>
              <p className='text-type'>{faq.categoryName}</p>
              <p className='text-title'>{faq.title}</p>
            </div>
            <img className='question-icon' src={arrowGray} alt="" />
          </Link>
        ))}
      </div>
    </div>
  )
}
