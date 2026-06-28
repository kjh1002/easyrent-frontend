/**
 * FAQ 상세 페이지(/FAQ/:id)
 * - URL 파라미터(id)로 FAQ 상세 내용 조회
 * - FAQ 제목, 유형, 답변 표시
 * - 고객센터 운영시간 안내(FooterCounsel 재사용)
 *
 * - TODO
 * 1. FAQ 상세 조회 API 연동 필요 (현재 더미 데이터)
 *
 * - 필요 api
 * 1. FAQ 상세 조회 (getFAQDetail)
 *
 * - 관련 api 파일
 *  src/js/apis/counsel/FAQ.js
 */
import React from 'react'
import { useParams } from 'react-router-dom'
import HeaderSimple from '../components/_common/HeaderSimple'
import FooterCounsel from '../components/counsel/FooterCounsel'

import '../styles/FAQ/FAQ.css'
import ContentFAQ from '../components/FAQ/ContentFAQ'

export default function FAQ() {
  const { id } = useParams()

  return (
    <div className='FAQ'>
      <HeaderSimple title='자주 묻는 질문' />
      <ContentFAQ id={id} />
      <FooterCounsel />
    </div>
  )
}
