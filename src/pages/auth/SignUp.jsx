/**
 * 회원가입 화면(/signup)
 * - 약관 동의
 * - 핸드폰 번호
 * - 기타(이메일, 생일)
 *
 * 로그인된 사용자의 필수 정보가 존재하지 않으면 이 페이지로 이동
 *
 * - TODO
 * 1. 로그인한 사용자의 필수정보 존재여부 조회 로직 필요
 *
 * - 필요 api
 * 1. 회원가입
 * 2. 핸드폰 인증 번호 발급/재발급
 * 3. 핸드폰 인증 번호 확인
 * 
 * - 관련 api 파일
 *  src/js/apis/phone.js
 *  src/js/apis/signup.js
 */
import { useState, useRef } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import iconBack from '@img/signUp/iconBack.svg'
import Terms from '../../components/auth/Terms'
import '../../styles/auth/SignUp.css'
import Phone from '../../components/auth/Phone'
import ETC from '../../components/auth/ETC'
import { signUp } from '../../js/apis/user/signup'
// [혜택 종료 2026-10] 친구 초대(추천인 코드) 종료 — 코드 검증·저장값 주입 중단
// import { checkReferralCode } from '../../js/apis/user/invite'
// import { getStoredInviteCode, clearStoredInviteCode } from '../../js/funtions/auth/inviteCode'
import { setAccessToken, setRefreshToken } from '../../js/apis/httpClient'
import { refreshMinFeeRate } from '../../js/funtions/minFeeRate'
import { slideTransition } from '../../js/funtions/animation/slideTransition'
import { isValidInitialEmail } from '../../js/funtions/format/email'
import ToastFail from '../../components/_common/ToastFail'

export default function SignUp() {
  const [step, setStep] = useState('terms')
  const [signUpData, setSignUpData] = useState({})
  const [isAnimating, setIsAnimating] = useState(false)
  const [toastTrigger, setToastTrigger] = useState(0)
  const [toastText, setToastText] = useState('잠시 후 시도해주세요')
  const navigate = useNavigate()
  const location = useLocation()
  const profile = location.state?.profile || {}
  const initialRefCode = '' // getStoredInviteCode()
  const contentRef = useRef(null)

  // 애니메이션 함수
  const animateTransition = (newStep, dir) => {
    if (isAnimating) return
    setIsAnimating(true)

    slideTransition({
      contentRef,
      direction: dir,
      onMidpoint: () => setStep(newStep),
      onComplete: () => setIsAnimating(false)
    })
  }

  // 단계 이동 함수
  const handleNext = (data) => {
    if (step === 'terms') {
      setSignUpData(prev => ({ ...prev, terms: data }))
      animateTransition('phone', 'next')
    } else if (step === 'phone') {
      setSignUpData(prev => ({ ...prev, phone: data }))
      animateTransition('etc', 'next')
    } else if (step === 'etc') {
      const finalData = { ...signUpData, etc: data }
      setSignUpData(finalData)

      const proceedSignUp = () => {
        signUp(finalData)
          .then(async (resp) => {
            if (resp?.accessToken) setAccessToken(resp.accessToken)
            if (resp?.refreshToken) setRefreshToken(resp.refreshToken)
            // clearStoredInviteCode()
            // 가입 축하 쿠폰 발급 반영
            await refreshMinFeeRate().catch(() => {})
            // 백엔드가 referralWarning 보낸 경우(재가입자 등) 토스트가 끝까지 보이도록
            // ToastFail 기본 duration(2000ms) + 노출 여유까지 기다린 후 이동
            if (resp?.referralWarning) {
              setToastText(resp.referralWarning)
              setToastTrigger(prev => prev + 1)
              setTimeout(() => navigate('/'), 3500)
            } else {
              navigate('/')
            }
          })
          .catch((error) => {
            const status = error?.response?.status
            const code = error?.response?.data?.code
            if (code === 'ALREADY_REGISTERED_OTHER_SOCIAL') {
              setToastText('다른 소셜 계정으로 이미 가입하신 적이 있어요. 가입 시 사용했던 계정으로 로그인해주세요.')
            } else if (code === 'SIGNUP_ALREADY_COMPLETED') {
              setToastText('이미 가입이 완료된 계정이에요.')
              setTimeout(() => navigate('/'), 1500)
            } else if (status === 409 || code === 'DUPLICATE_PHONE' || code === 'PHONE_ALREADY_EXISTS') {
              setToastText('이미 가입된 전화번호예요')
            } else {
              setToastText('잠시 후 시도해주세요')
            }
            setToastTrigger(prev => prev + 1)
          })
      }

      // [혜택 종료 2026-10] 추천인 코드 검증 생략 — 코드 입력란이 없어 항상 바로 가입 진행
      proceedSignUp()
      // const refCode = data?.code && String(data.code).trim()
      // if (refCode) {
      //   checkReferralCode(refCode)
      //     .then((result) => {
      //       if (!result?.valid) {
      //         setToastText('유효하지 않는 코드입니다')
      //         setToastTrigger(prev => prev + 1)
      //         return
      //       }
      //       // 코드 자체는 유효하지만 현재 사용자에게 적용 불가 (재가입자/본인 코드 등)
      //       if (result.applicableForCurrentUser === false) {
      //         setToastText(result.reason || '이미 가입된 내역이 있어 추천인 등록이 불가해요')
      //         setToastTrigger(prev => prev + 1)
      //         return
      //       }
      //       proceedSignUp()
      //     })
      //     .catch(() => {
      //       setToastText('잠시 후 시도해주세요')
      //       setToastTrigger(prev => prev + 1)
      //     })
      // } else {
      //   proceedSignUp()
      // }
    }
  }

  const handleBack = () => {
    if (isAnimating) return
    if (step === 'terms') {
      navigate('/login')
    } else if (step === 'phone') {
      animateTransition('terms', 'back')
    } else if (step === 'etc') {
      animateTransition('phone', 'back')
    }
  }

  return (
    <div className='signUp'>
      <ToastFail trigger={toastTrigger} text={toastText}/>
      <div className='signUp-header'>
        <div className='header-back' onClick={handleBack}>
          <img src={iconBack} alt='뒤로가기' />
        </div>
      </div>
      <div className='signUp-content' ref={contentRef}>
        {step === 'terms' && <Terms onNext={handleNext} />}
        {step === 'phone' && (
          <Phone
            onNext={handleNext}
            onToast={(msg) => {
              setToastText(msg || '잠시 후 시도해주세요')
              setToastTrigger(prev => prev + 1)
            }}
            initialPhone={profile.phone}
          />
        )}
        {step === 'etc' && (
          <ETC
            onNext={handleNext}
            initialName={profile.name || ''}
            initialEmail={isValidInitialEmail(profile.email) ? profile.email : ''}
            initialBirth={profile.birth}
            initialRefCode={initialRefCode}
          />
        )}
      </div>
    </div>
  )
}
