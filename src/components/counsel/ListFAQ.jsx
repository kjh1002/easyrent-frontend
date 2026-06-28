import { useState, useEffect } from 'react'

import arrowGray from '@img/home/chevron-right-gray.svg'

import { getFAQList } from '../../js/apis/counsel/FAQ'

import '../../styles/counsel/ListFAQ.css'
import { Link } from 'react-router-dom'

export default function ListFAQ() {
  const [faqList, setFaqList] = useState([])

  useEffect(() => {
    const fetchFAQList = async () => {
      const data = await getFAQList()
      setFaqList(data)
    }
    fetchFAQList()
  }, [])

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
