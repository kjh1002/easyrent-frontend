/**
 * 내 정보 상세 페이지(/my/detail)
 * - 프로필 이미지 표시
 * - 로그인 정보(소셜 로그인 유형) 표시
 * - 기본 정보(이름, 이메일, 휴대폰 번호, 생년월일) 표시
 * - 회원탈퇴 링크
 * - 유의사항 안내
 *
 * - TODO
 * 1. 사용자 상세 정보 조회 API 연동 필요 (현재 더미 데이터)
 * 2. 각 기본 정보 항목 수정 기능 구현 필요
 *
 * - 필요 api
 * 1. 사용자 상세 정보 조회 (getUserDetail)
 *
 * - 관련 api 파일
 *  src/js/apis/user/info.js
 */
import React, { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import HeaderSimple from '../components/_common/HeaderSimple'
import ToastSuccess from '../components/_common/ToastSuccess'
import ButtonListMyDetail from '../components/myDetail/ButtonListMyDetail'
import ButtonListMyDetailSkeleton from '../components/myDetail/ButtonListMyDetailSkeleton'
import userIcon from '@img/my/userIcon.svg'
import { getUserDetail } from '../js/apis/user/info'

import '../styles/myDetail/MyDetail.css'
import FooterMyDetail from '../components/myDetail/FooterMyDetail'

export default function MyDetail() {
  const location = useLocation()
  const [toastTrigger, setToastTrigger] = useState(0)
  const [toastText, setToastText] = useState('')
  // null = 불러오는 중(loading) 또는 조회 실패
  const [userDetail, setUserDetail] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    const fetchUserDetail = async () => {
      setLoading(true)
      try {
        const data = await getUserDetail()
        if (cancelled) return
        setUserDetail(data)
      } catch (error) {
        if (import.meta.env.DEV) console.debug('[MyDetail] 사용자 상세 조회 실패:', error)
        if (cancelled) return
        setUserDetail(null)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    fetchUserDetail()
    return () => { cancelled = true }
  }, [])

  // 수정 완료 후 토스트 표시
  React.useEffect(() => {
    if (location.state?.type && location.state?.status === 'success') {
      setToastText(`${location.state.type} 변경에 성공했습니다.`)
      setToastTrigger((prev) => prev + 1)
      // state 초기화 (뒤로가기 시 토스트 재표시 방지)
      window.history.replaceState({}, document.title)
    }
  }, [location.state])

  return (
    <div className='myDetail'>
      <HeaderSimple title={userDetail ? `${userDetail.name?.trim() || '이름을 입력해주세요 '}님` : ''} url='/my' />
      <div className='myDetail-content'>
        <div className='content-profile'>
          <img className='profile-image' src={userIcon} alt="" />
        </div>
        {loading ? <ButtonListMyDetailSkeleton /> : <ButtonListMyDetail userDetail={userDetail} />}
      </div>
      <FooterMyDetail />
      <ToastSuccess trigger={toastTrigger} text={toastText} />
    </div>
  )
}
