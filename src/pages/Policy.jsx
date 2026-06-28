/**
 * 약관 및 정책 페이지(/policy)
 * - 개인정보 보호 안내 배너
 * - 약관 목록 카테고리별 그룹화 표시
 * - 약관 상세 페이지(/policy/detail/:id) 이동
 * - 약관 관련 문의 안내 및 서비스 정보(버전, 최종 업데이트, 제공자, 사업자 등록번호)
 *
 * - TODO
 * 1. 약관 목록 조회 API 연동 필요 (현재 더미 데이터)
 *
 * - 필요 api
 * 1. 약관 목록 조회 (getPolicyList)
 *
 * - 관련 api 파일
 *  src/js/apis/counsel/policy.js
 */
import React from 'react'
import brand from '@brand'

import '../styles/policy/Policy.css'
import HeaderSimple from '../components/_common/HeaderSimple'
import ListPolicy from '../components/policy/ListPolicy'
import FooterPolicy from '../components/policy/FooterPolicy'

export default function Policy() {
  return (
    <div className='policy'>
      <HeaderSimple title='약관 및 정책' />
      <div className='policy-content'>
        <div className='policy-banner'>
          <p className='banner-title'>안전한 서비스 이용을 위해</p>
          <p className='banner-description'>{brand.shortName}는 고객님의 개인정보를 안전하게 보호하고 있어요.</p>
        </div>
        <ListPolicy />
      </div>
      <FooterPolicy />
    </div>
  )
}
