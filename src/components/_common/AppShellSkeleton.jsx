import AppImage from './AppImage.jsx'
import Skeleton from './Skeleton'
import NavigationBar from './NavigationBar'
import brand from '@brand'
import iconLogo from '@img/header/iconLogo.svg'
import iconAlarm from '@img/header/alarm.svg'
import iconMenu from '@img/header/iconMenu.svg'
import iconBack from '@img/signUp/iconBack.svg'
import benefitBg from '@img/benefit/benefitBg.svg'
import benefitBgWide from '@img/benefit/benefitBgWide.svg'

import BannerGroupSkeleton from '../home/BannerGroupSkeleton'
import AddOn from '../home/AddOn'
import NotificationSkeleton from '../home/NotificationSkeleton'
import PayHistorySkeleton from '../home/PayHistorySkeleton'
import BenefitsSlideSkeleton from '../home/BenefitsSlideSkeleton'
import TabPay from '../pay/TabPay'
import ContentPaySkeleton from '../pay/ContentPaySkeleton'
import CardGroupSkeleton from '../benefit/CardGroupSkeleton'
import EventGroupSkeleton from '../benefit/EventGroupSkeleton'
import UserInfoSkeleton from '../my/UserInfoSkeleton'
import ButtonListMy from '../my/ButtonListMy'
import { resolveSubShell } from './SubPageShells'

import '../../styles/_common/Header.css'
import '../../styles/_common/HeaderSimple.css'
import '../../styles/home/Home.css'
import '../../styles/pay/Pay.css'
import '../../styles/benefit/Benefit.css'
import '../../styles/my/My.css'
import '../../styles/_common/AppShellSkeleton.css'

// 서브 화면 헤더 제목 (각 페이지의 HeaderSimple title 과 동일하게 유지)
const SUB_TITLES = [
  [/^\/alarm\/setting$/, '알림 설정'],
  [/^\/alarm$/, '알림'],
  [/^\/benefit\/coupon$/, '쿠폰'],
  // [/^\/benefit\/point$/, '적립 포인트 내역'], // [포인트 종료 2026-10]
  // [/^\/benefit\/invite$/, '친구 초대'], // [혜택 종료 2026-10]
  [/^\/my\/counsel\/FAQ\//, '자주 묻는 질문'],
  [/^\/my\/counsel$/, '고객센터'],
  [/^\/my\/pay\/history\/.+/, '상세 내역'],
  [/^\/my\/pay\/history$/, '결제 내역'],
  [/^\/my\/withdraw$/, '회원 탈퇴'],
  [/^\/notice/, '공지사항'],
  [/^\/policy/, '약관 및 정책'],
  [/^\/gasbill$/, '가스비 예측'],
  [/^\/lottorent/, '월세 로또'],
  [/^\/pay\/contract\/detail\//, '상세 내역'],
]
const subTitle = (pathname) => SUB_TITLES.find(([pattern]) => pattern.test(pathname))?.[1] ?? null

function HeaderShell({ isHome }) {
  // Header 와 같은 마크업. 알림 조회(API)만 하지 않는다.
  return (
    <header className={`header${isHome ? ' header-shadow' : ''}`}>
      <div className='header-logo'>
        <AppImage className='logo-image' src={iconLogo} alt='' />
      </div>
      <div className='header-button'>
        <span className='header-alarm'>
          <AppImage src={iconAlarm} alt='' className='alarm-icon' />
        </span>
        {isHome && <AppImage className='header-menu' src={iconMenu} alt='' />}
      </div>
    </header>
  )
}

function HomeShell() {
  return (
    <div className='home'>
      <HeaderShell isHome />
      <main className='home-content'>
        <BannerGroupSkeleton />
        <AddOn />
        <NotificationSkeleton />
        <PayHistorySkeleton />
        <BenefitsSlideSkeleton />
      </main>
    </div>
  )
}

function PayShell({ search }) {
  const tab = new URLSearchParams(search).get('tab') || 'house'
  return (
    <div className='pay'>
      <HeaderShell />
      <div className='pay-content'>
        <TabPay activeTab={tab} onTabChange={() => {}} />
        <ContentPaySkeleton category={tab} />
      </div>
    </div>
  )
}

function BenefitShell() {
  return (
    <div className='benefit'>
      <HeaderShell />
      <div className='benefit-content'>
        <picture className='benefit-bg'>
          <source srcSet={benefitBgWide} media='(min-width: 690px)' />
          <AppImage src={benefitBg} alt='' />
        </picture>
        <div className='benefit-title'>
          <p className='title-name'>혜택존</p>
          <p className='title-desciption'>다양한 혜택과 이벤트를 놓치지 마세요</p>
        </div>
        <CardGroupSkeleton />
        <EventGroupSkeleton />
      </div>
    </div>
  )
}

function MyShell() {
  return (
    <div className='my'>
      <HeaderShell />
      <div className='my-content'>
        <UserInfoSkeleton />
        <ButtonListMy />
        <div className='content-version'>
          <p className='version-text'>앱 버전 {brand.version} · 최신 버전</p>
        </div>
      </div>
    </div>
  )
}

function SubShell({ pathname, search }) {
  // 라우트별 실제 페이지 셸이 있으면 그것을, 없으면 뒤로가기 헤더 + 목록 블록
  const RouteShell = resolveSubShell(pathname)
  if (RouteShell) return <RouteShell pathname={pathname} search={search} />
  const title = subTitle(pathname)
  return (
    <div className='appShellSkeleton-sub'>
      <header className='headerSimple'>
        <span className='headerSimple-back'>
          <AppImage className='back-image' src={iconBack} alt='' />
        </span>
        <div className='headerSimple-title'>
          {title ? <span className='title-text'>{title}</span> : <Skeleton variant='text' className='shell-title' />}
        </div>
      </header>
      <div className='appShellSkeleton-subContent'>
        {[0, 1, 2, 3].map((index) => (
          <div key={index} className='shell-row'>
            <Skeleton variant='circle' className='shell-avatar' />
            <div className='shell-lines'>
              <Skeleton variant='text' className='shell-line long' />
              <Skeleton variant='text' className='shell-line medium' />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

const TAB_SHELLS = { '/': HomeShell, '/pay': PayShell, '/benefit': BenefitShell, '/my': MyShell }

/**
 * 앱 셸 스켈레톤 — 페이지 컴포넌트가 아직 없을 때(인증 확인 중, 라우트 청크 다운로드 중,
 * 네이티브 브리지 연결 중) 실제 페이지와 같은 레이아웃을 먼저 그린다.
 *
 * - 하단 탭 화면(/, /pay, /benefit, /my): 해당 페이지의 루트 레이아웃 + 정적 섹션은 실제 그대로,
 *   데이터 섹션은 각 섹션 스켈레톤 → 페이지가 마운트된 뒤 보이는 스켈레톤 상태와 동일
 * - 그 외 화면: SubPageShells 에 정의된 라우트별 실제 페이지 레이아웃(헤더·정적 섹션 + 데이터 스켈레톤),
 *   정의가 없는 화면은 뒤로가기 헤더(라우트별 실제 제목) + 목록 블록
 *
 * - withNav: 하단 탭바까지 그릴지. App 안에서는 탭바를 PageTransition 밖에서 따로 그리므로 false,
 *   App 마운트 전(main.jsx)에서만 true
 *
 * NavigationBar/AddOn/ButtonListMy 가 라우터 컨텍스트를 쓰므로 Router 안에서 렌더해야 한다.
 */
export default function AppShellSkeleton({
  pathname = globalThis.location?.pathname ?? '/',
  search = globalThis.location?.search ?? '',
  label = '화면을 불러오는 중',
  withNav = false,
}) {
  const Shell = TAB_SHELLS[pathname]
  return (
    <div className={`appShellSkeleton ${Shell ? 'is-tab' : 'is-sub'}`} role='status' aria-busy='true' aria-label={label}>
      {Shell ? <Shell search={search} /> : <SubShell pathname={pathname} search={search} />}
      {Shell && withNav && <NavigationBar />}
    </div>
  )
}
