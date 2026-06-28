/**
 * 약관 상세 페이지(/policy/detail/:id)
 * - URL 파라미터(id)로 약관 상세 내용 조회
 * - 약관 제목, 날짜, 본문 표시
 *
 * - TODO
 * 1. 약관 상세 조회 API 연동 필요 (현재 더미 데이터)
 *
 * - 필요 api
 * 1. 약관 상세 조회 (getPolicyDetail)
 *
 * - 관련 api 파일
 *  src/js/apis/counsel/policy.js
 */
import React from 'react'
import HeaderSimple from '../components/_common/HeaderSimple'
import ContentPolicyDetail from '../components/policyDetail/ContentPolicyDetail'

import '../styles/policyDetail/PolicyDetail.css'

export default function PolicyDetail() {
  return (
    <div className='policyDetail'>
      <HeaderSimple title='약관 및 정책' />
      <ContentPolicyDetail />
    </div>
  )
}
