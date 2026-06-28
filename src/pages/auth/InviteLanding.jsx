/**
 * 친구 초대 링크 진입 페이지(/invite/:code)
 * - URL 경로에서 추천인 코드를 추출해 localStorage에 저장
 * - 저장 후 로그인 페이지로 리다이렉트
 * - 회원가입 시점에 ETC 단계에서 storage 값을 꺼내 자동 주입한다.
 */
import { useEffect } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { setStoredInviteCode } from '../../js/funtions/auth/inviteCode'

export default function InviteLanding() {
  const { code } = useParams()

  useEffect(() => {
    if (code && code.trim()) setStoredInviteCode(code.trim())
  }, [code])

  return <Navigate to='/login' replace />
}
