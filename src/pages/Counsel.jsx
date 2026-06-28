/**
 * 고객센터 페이지(/counsel)
 * - 1:1 문의 버튼(전화, 이메일, 카카오톡) 및 모달 확인
 * - 자주 묻는 질문(FAQ) 목록 표시
 * - 고객센터 운영시간 안내
 *
 * - TODO
 * 1. FAQ 목록/상세 조회 API 연동 필요 (현재 더미 데이터)
 * 2. 약관/정책 조회 API 연동 필요 (현재 더미 데이터)
 *
 * - 필요 api
 * 1. FAQ 목록 조회 (getFAQList)
 * 2. 약관 목록 조회 (getPolicyList)
 *
 * - 관련 api 파일
 *  src/js/apis/counsel/FAQ.js
 *  src/js/apis/counsel/policy.js
 */
import { useState } from 'react'
import HeaderSimple from '../components/_common/HeaderSimple'

import '../styles/counsel/Counsel.css'
import ButtonCounsel from '../components/counsel/ButtonCounsel'
import ListFAQ from '../components/counsel/ListFAQ'
import FooterCounsel from '../components/counsel/FooterCounsel'
import ModalCounsel from '../components/counsel/ModalCounsel'
import ChatBot from '../components/counsel/ChatBot'

export default function Counsel() {
  const [modalType, setModalType] = useState(null)

  return (
    <div className='counsel'>
      <ModalCounsel
        isOpen={modalType !== null}
        type={modalType}
        onClose={() => setModalType(null)}
      />
      <ChatBot />
      <HeaderSimple title='고객센터' />
      <div className='counsel-content'>
        <ButtonCounsel onButtonClick={setModalType} />
        <div className='content-divider'></div>
        <ListFAQ />
      </div>
      <FooterCounsel />
    </div>
  )
}
