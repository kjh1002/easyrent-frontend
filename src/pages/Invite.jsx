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
import InviteSkeleton from '../components/invite/InviteSkeleton'
import FooterInvite from '../components/invite/FooterInvite'

import { getInvite } from '../js/apis/user/invite'

import '../styles/invite/Invite.css'

// 조회 실패 시 표시할 빈 값 (스켈레톤이 남지 않도록 페이지 구조는 그대로 렌더)
const EMPTY_INVITE = { code: '', link: '', totalInvited: 0, earnedPoints: 0 }

export default function Invite() {
  // null = 불러오는 중
  const [invite, setInvite] = useState(null)

  useEffect(() => {
    let cancelled = false
    const fetchInvite = async () => {
      let data = EMPTY_INVITE
      try {
        data = await getInvite()
      } catch (error) {
        if (import.meta.env.DEV) console.debug('[Invite] 초대 정보 조회 실패:', error)
      }
      if (cancelled) return
      setInvite(data)
    }
    fetchInvite()
    return () => { cancelled = true }
  }, [])

  return (
    <div className='invite'>
      <HeaderSimple title='친구 초대' />
      <div className='invite-content'>
        <BenefitInvite />
        {invite === null ? <InviteSkeleton /> : (
          <>
            <CodeInvite code={invite.code} />
            <LinkInvite link={invite.link} />
            <StatusInvite totalInvited={invite.totalInvited} earnedPoints={invite.earnedPoints} />
          </>
        )}
      </div>
      <FooterInvite />
    </div>
  )
}
