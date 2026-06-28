/**
 * 홈 화면(/)
 * - 배너 그룹 (계약 목록)
 * - 알림 (공지)
 * - 결제 내역
 * - 혜택
 * - 신규 계약 모달
 *
 * - 필요 api
 * 1. 계약(주소) 목록 조회
 * 2. 공지 목록 조회
 * 3. 최근 결제 내역 조회
 * 4. 혜택 목록 조회
 *
 * - 관련 api 파일
 *  src/js/apis/contracts/contracts.js
 *  src/js/apis/contracts/pay.js
 *  src/js/apis/ad/notification.js
 */
import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import Header from '../components/_common/Header'
import NavigationBar from '../components/_common/NavigationBar'
import ToastSuccess from '../components/_common/ToastSuccess'

import BannerGroup from '../components/home/BannerGroup'
import Notification from '../components/home/Notification'
import PayHistory from '../components/home/PayHistory'
import ModalNewConstract from '../components/home/ModalNewConstract'
import BenefitsSlide from '../components/home/BenefitsSlide'

import '../styles/home/Home.css'
import { getMyProfile } from '../js/apis/user/info'
import { registerFCMToken } from '../js/apis/user/deviceToken'
import { refreshMinFeeRate } from '../js/funtions/minFeeRate'
import { getContracts } from '../js/apis/contracts/contracts'
import AddOn from '../components/home/AddOn'

export default function Home() {
  const navigate = useNavigate()
  const location = useLocation()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [minFeeRate, setMinFeeRate] = useState(null)
  const [toastTrigger, setToastTrigger] = useState(0)
  const [toastText, setToastText] = useState('')

  // OAuth 콜백에서 dormancy_restored=1 쿼리로 도착한 경우 토스트 노출 후 쿼리 정리
  useEffect(() => {
    const params = new URLSearchParams(location.search)
    if (params.get('dormancy_restored') === '1') {
      setToastText('휴면 상태가 해제됐어요')
      setToastTrigger((prev) => prev + 1)
      params.delete('dormancy_restored')
      const newSearch = params.toString()
      navigate(
        { pathname: location.pathname, search: newSearch ? `?${newSearch}` : '' },
        { replace: true }
      )
    }
  }, [location.search, location.pathname, navigate])

  // 로그인 + 회원가입 완료 여부 체크 + FCM 토큰 등록
  useEffect(() => {
    const checkSignupStatus = async () => {
      try {
        const user = await getMyProfile()

        // 로그인은 되었지만 회원가입(온보딩)이 완료되지 않은 경우 → /signup으로 이동 (프로필로 폼 미리 채움)
        if (user && user.signupCompleted === false) {
          navigate('/signup', { state: { profile: user } })
        } else if (user && user.signupCompleted === true) {
          // 회원가입 완료된 사용자: FCM 토큰 등록 (푸시 알림)
          try {
            await registerFCMToken()
            if (import.meta.env.DEV) {
              console.log('✅ FCM 토큰 등록 완료')
            }
          } catch (fcmError) {
            // FCM 등록 실패해도 앱 사용에는 문제 없음 (푸시만 안 받음)
            if (import.meta.env.DEV) {
              console.warn('⚠️ FCM 토큰 등록 실패:', fcmError)
            }
          }
        }
      } catch (error) {
        // 401 등 비로그인 상태면 그냥 홈을 보여준다
        if (import.meta.env.DEV) {
          console.debug('getMyProfile 실패 (비로그인 또는 에러):', error)
        }
      }
    }

    checkSignupStatus()
  }, [navigate])

  // 홈 진입 시 보유 쿠폰 기준 "나의 최소 수수료" 갱신 → state에 반영해 배너가 새로고침 없이 갱신되도록
  useEffect(() => {
    refreshMinFeeRate()
      .then((rate) => setMinFeeRate(rate))
      .catch((error) => {
        if (import.meta.env.DEV) {
          console.debug('[Home] 최소 수수료 갱신 실패 (비로그인 또는 에러):', error)
        }
      })
  }, [])

  const handleOpenModal = async () => {
    try {
      const result = await getContracts()
      if (result?.addresses?.length > 0) {
        // 등록된 계약이 있으면 페이 탭으로 이동
        navigate('/pay')
        return
      }
    } catch (e) {
      // API 실패 시 모달 표시
    }
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
  }

  const handleConfirmModal = () => {
    setIsModalOpen(false)
    navigate('/pay/contract')
  }

  return (
    <div className='home'>
      <Header />
      <main className='home-content'>
        <BannerGroup onOpenModal={handleOpenModal} minFeeRate={minFeeRate} />
        <AddOn />
        <Notification />
        <PayHistory onOpenModal={handleOpenModal} />
        <BenefitsSlide />
      </main>
      <NavigationBar />

      <ModalNewConstract
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onConfirm={handleConfirmModal}
      />
      <ToastSuccess trigger={toastTrigger} text={toastText} />
    </div>
  )
}
