/**
 * 친구 초대 페이지(/invite)
 * - 초대 혜택 안내
 * - 초대 코드 및 초대 링크 표시
 * - 초대 현황(초대한 인원 수, 적립 포인트) 표시
 *
 * - TODO
 * 1. 초대 정보 조회 API 연동 필요 (현재 더미 데이터)
 *
 * - 필요 api
 * 1. 초대 정보 조회 (getInvite)
 *
 * - 관련 api 파일
 *  src/js/apis/user/invite.js
 */
import { useState, useEffect } from 'react'

import HeaderSimple from '../components/_common/HeaderSimple'
import BenefitInvite from '../components/invite/BenefitInvite'
import CodeInvite from '../components/invite/CodeInvite'
import LinkInvite from '../components/invite/LinkInvite'
import StatusInvite from '../components/invite/StatusInvite'
import FooterInvite from '../components/invite/FooterInvite'

import { getInvite } from '../js/apis/user/invite'

import '../styles/invite/Invite.css'

export default function Invite() {
  const [invite, setInvite] = useState(null)

  useEffect(() => {
    const fetchInvite = async () => {
      const data = await getInvite()
      setInvite(data)
    }
    fetchInvite()
  }, [])

  if (!invite) return null  // 에러 처리

  return (
    <div className='invite'>
      <HeaderSimple title='친구 초대' />
      <div className='invite-content'>
        <BenefitInvite />
        <CodeInvite code={invite.code} />
        <LinkInvite link={invite.link} />
        <StatusInvite totalInvited={invite.totalInvited} earnedPoints={invite.earnedPoints} />
      </div>
      <FooterInvite />
    </div>
  )
}
