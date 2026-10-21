import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { useEffect, lazy, Suspense } from 'react'
import PageTransition from './components/_common/PageTransition'
import NavigationBar from './components/_common/NavigationBar'
import PrivateRoute from './components/_common/PrivateRoute'
import ErrorBoundary from './components/_common/ErrorBoundary'
import AppShellSkeleton from './components/_common/AppShellSkeleton'
import { onForegroundMessage } from './js/firebase'

// 첫 진입 화면(로그인/홈)은 즉시 로드 — 나머지는 라우트 단위로 코드 분할
import Auth from './pages/auth/Auth'
import Home from './pages/Home'

const SignUp = lazy(() => import('./pages/auth/SignUp'))
// [혜택 종료 2026-10] 친구 초대 라우트 중단
// const InviteLanding = lazy(() => import('./pages/auth/InviteLanding'))
const Alarm = lazy(() => import('./pages/Alarm'))
const Benefit = lazy(() => import('./pages/Benefit'))
const Coupon = lazy(() => import('./pages/Coupon'))
// [포인트 종료 2026-10] 포인트 내역 라우트 중단
// const Point = lazy(() => import('./pages/Point'))
const My = lazy(() => import('./pages/My'))
const MyDetail = lazy(() => import('./pages/MyDetail'))
// const Invite = lazy(() => import('./pages/Invite'))
const Counsel = lazy(() => import('./pages/Counsel'))
const FAQ = lazy(() => import('./pages/FAQ'))
const Policy = lazy(() => import('./pages/Policy'))
const PolicyDetail = lazy(() => import('./pages/PolicyDetail'))
const AlarmSetting = lazy(() => import('./pages/AlarmSetting'))
const MyPayHistory = lazy(() => import('./pages/MyPayHistory'))
const MyPayDetail = lazy(() => import('./pages/MyPayDetail'))
const Pay = lazy(() => import('./pages/Pay'))
const MyEdit = lazy(() => import('./pages/MyEdit'))
const PayContract = lazy(() => import('./pages/PayContract'))
const PayContractDetail = lazy(() => import('./pages/PayContractDetail'))
const PayProceed = lazy(() => import('./pages/PayProceed'))
const PaySuccess = lazy(() => import('./pages/PaySuccess'))
const PayFail = lazy(() => import('./pages/PayFail'))
const PayCancel = lazy(() => import('./pages/PayCancel'))
const PayInfo = lazy(() => import('./pages/PayInfo'))
const PayDetail = lazy(() => import('./pages/PayDetail'))
const Withdraw = lazy(() => import('./pages/Withdraw'))
const Notice = lazy(() => import('./pages/Notice'))
const NoticeDetail = lazy(() => import('./pages/NoticeDetail'))
const GasBill = lazy(() => import('./pages/GasBill'))
const MoneyCalc = lazy(() => import('./pages/MoneyCalc'))
const LottoRent = lazy(() => import('./pages/LottoRent'))
const LottoRentResult = lazy(() => import('./pages/LottoRentResult'))
const LottoRentRecords = lazy(() => import('./pages/LottoRentRecords'))
const SavedLottoRent = lazy(() => import('./pages/SavedLottoRent'))

// 하단 탭바는 페이지 전환 애니메이션 밖에 두어 탭 이동 시 고정되게 한다
const TAB_PATHS = ['/', '/pay', '/benefit', '/my']

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <>
    <PageTransition>
      {/* 라우트 청크 다운로드 중(느린 네트워크) 흰 화면 대신 셸 스켈레톤 */}
      <Suspense fallback={<AppShellSkeleton pathname={location.pathname} />}>
        <Routes location={location}>
          <Route path="/login" element={<Auth />} />
          <Route path='/signup' element={<SignUp />} />
          {/* <Route path='/invite/:code' element={<InviteLanding />} /> */}

          <Route path='/policy' element={<Policy />} />
          <Route path='/policy/detail/:code' element={<PolicyDetail />} />

          <Route element={<PrivateRoute />}>
            <Route path='/' element={<Home />} />

            <Route path='/benefit' element={<Benefit />} />
            <Route path='/benefit/coupon' element={<Coupon />} />
            {/* <Route path='/benefit/point' element={<Point />} /> */}
            {/* <Route path='/benefit/invite' element={<Invite />} /> */}

            <Route path='/pay' element={<Pay />} />
            <Route path='/pay/contract' element={<PayContract />} />
            <Route path='/pay/contract/edit/:contractId' element={<PayContract />} />
            <Route path='/pay/contract/detail/:id' element={<PayContractDetail />} />
            <Route path='/pay/proceed/:id' element={<PayProceed />} />
            <Route path='/pay/proceed/:id/success?' element={<PaySuccess />} />
            <Route path='/pay/proceed/:id/fail?' element={<PayFail />} />
            <Route path='/pay/proceed/:id/cancel?' element={<PayCancel />} />
            <Route path='/pay/:id' element={<PayInfo />} />
            <Route path='/pay/:id/detail' element={<PayDetail />} />

            <Route path='/my' element={<My />} />
            <Route path='/my/detail' element={<MyDetail />} />
            <Route path='/my/edit/:type' element={<MyEdit />} />
            <Route path='/my/counsel' element={<Counsel />} />
            <Route path='/my/counsel/FAQ/:id' element={<FAQ />} />
            <Route path='/my/pay/history' element={<MyPayHistory />} />
            <Route path='/my/pay/history/:id' element={<MyPayDetail />} />
            <Route path='/my/withdraw' element={<Withdraw />} />

            <Route path='/alarm' element={<Alarm />} />
            <Route path='/alarm/setting' element={<AlarmSetting />} />

            <Route path='/notice' element={<Notice />} />
            <Route path='/notice/detail/:id' element={<NoticeDetail />} />

            <Route path='/gasbill' element={<GasBill />} />

            <Route path='/moneycalc' element={<MoneyCalc />} />

            <Route path='/lottorent' element={<LottoRent />} />
            <Route path='/lottorent/result' element={<LottoRentResult />} />
            <Route path='/lottorent/records/:date' element={<LottoRentRecords />} />
            <Route path='/lottorent/saved' element={<SavedLottoRent />} />
          </Route>
        </Routes>
      </Suspense>
    </PageTransition>
    {TAB_PATHS.includes(location.pathname) && <NavigationBar />}
    </>
  )
}

function App() {
  // FCM 포그라운드 메시지 수신 (앱이 열려있을 때)
  useEffect(() => {
    const unsubscribe = onForegroundMessage((payload) => {
      console.log('[FCM] 포그라운드 메시지 수신:', payload)

      const title = payload.notification?.title || payload.data?.title || '알림'
      const body = payload.notification?.body || payload.data?.body || ''

      // 브라우저 알림 표시
      if (Notification.permission === 'granted') {
        new Notification(title, {
          body,
          icon: '/favicon.ico',
          data: payload.data,
        })
      } else {
        // 권한이 없으면 콘솔에만 출력 (또는 UI 토스트 메시지로 표시 가능)
        console.log('[FCM] 알림:', title, body)
      }
    })

    return () => {
      unsubscribe()
    }
  }, [])

  return (
    <div className='app'>
      <ErrorBoundary>
        <BrowserRouter>
          <AnimatedRoutes />
        </BrowserRouter>
      </ErrorBoundary>
    </div>
  )
}

export default App
