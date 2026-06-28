import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Auth from './pages/auth/Auth'
import SignUp from './pages/auth/SignUp'
import InviteLanding from './pages/auth/InviteLanding'
import OAuthErrorHandler from './components/auth/OAuthErrorHandler'
import Home from './pages/Home'
import Alarm from './pages/Alarm'
import PageTransition from './components/_common/PageTransition'
import PrivateRoute from './components/_common/PrivateRoute'
import Benefit from './pages/Benefit'
import Coupon from './pages/Coupon'
import Point from './pages/Point'
import My from './pages/My'
import MyDetail from './pages/MyDetail'
import Invite from './pages/Invite'
import Counsel from './pages/Counsel'
import FAQ from './pages/FAQ'
import Policy from './pages/Policy'
import PolicyDetail from './pages/PolicyDetail'
import AlarmSetting from './pages/AlarmSetting'
import MyPayHistory from './pages/MyPayHistory'
import MyPayDetail from './pages/MyPayDetail'
import Pay from './pages/Pay'
import MyEdit from './pages/MyEdit'
import PayContract from './pages/PayContract'
import PayContractDetail from './pages/PayContractDetail'
import PayProceed from './pages/PayProceed'
import PaySuccess from './pages/PaySuccess'
import PayFail from './pages/PayFail'
import PayCancel from './pages/PayCancel'
import PayInfo from './pages/PayInfo'
import PayDetail from './pages/PayDetail'
import { onForegroundMessage } from './js/firebase'
import Withdraw from './pages/Withdraw'
import Notice from './pages/Notice'
import NoticeDetail from './pages/NoticeDetail'
import GasBill from './pages/GasBill'
import GasBillAdd from './pages/GasBillAdd'
import MoneyCalc from './pages/MoneyCalc'
import LottoRent from './pages/LottoRent'
import LottoRentResult from './pages/LottoRentResult'
import LottoRentRecords from './pages/LottoRentRecords'
import SavedLottoRent from './pages/SavedLottoRent'

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <PageTransition>
      <Routes location={location}>
        <Route path="/login" element={<Auth />} />
        <Route path='/signup' element={<SignUp />} />
        <Route path='/invite/:code' element={<InviteLanding />} />

        <Route element={<PrivateRoute />}>
          <Route path='/' element={<Home />} />

          <Route path='/benefit' element={<Benefit />} />
          <Route path='/benefit/coupon' element={<Coupon />} />
          <Route path='/benefit/point' element={<Point />} />
          <Route path='/benefit/invite' element={<Invite />} />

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

          <Route path='/policy' element={<Policy />} />
          <Route path='/policy/detail/:code' element={<PolicyDetail />} />

          <Route path='/alarm' element={<Alarm />} />
          <Route path='/alarm/setting' element={<AlarmSetting />} />

          <Route path='/notice' element={<Notice />} />
          <Route path='/notice/detail/:id' element={<NoticeDetail />} />

          <Route path='/gasbill' element={<GasBill />} />
          <Route path='/gasbill/add' element={<GasBillAdd />} />

          <Route path='/moneycalc' element={<MoneyCalc />} />

          <Route path='/lottorent' element={<LottoRent />} />
          <Route path='/lottorent/result' element={<LottoRentResult />} />
          <Route path='/lottorent/records/:date' element={<LottoRentRecords />} />
          <Route path='/lottorent/saved' element={<SavedLottoRent />} />
        </Route>
      </Routes>
    </PageTransition>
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
      <BrowserRouter>
        <AnimatedRoutes />
      </BrowserRouter>
    </div>
  )
}

export default App
