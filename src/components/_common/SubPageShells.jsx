import AppImage from './AppImage.jsx'
import Skeleton from './Skeleton'
import brand from '@brand'
import iconBack from '@img/signUp/iconBack.svg'
import userIcon from '@img/my/userIcon.svg'

import AlarmListSkeleton from '../alarm/AlarmListSkeleton'
import ToggleListAlarmSettingSkeleton from '../alarmSetting/ToggleListAlarmSettingSkeleton'
import FooterAlarmSetting from '../alarmSetting/FooterAlarmSetting'
import TabNotice from '../notice/TabNotice'
import ContentNoticeSkeleton from '../notice/ContentNoticeSkeleton'
import ContentNoticeDetailSkeleton from '../noticeDetail/ContentNoticeDetailSkeleton'
import NavigatorNoticeDetail from '../noticeDetail/NavigatorNoticeDetail'
import Fee from '../coupon/Fee'
import CouponListSkeleton from '../coupon/CouponListSkeleton'
// [포인트 종료 2026-10] 포인트 내역 화면 중단
// import TabPoint from '../point/TabPoint'
// import PointHistorySkeleton from '../point/PointHistorySkeleton'
// [혜택 종료 2026-10] 친구 초대 화면 중단
// import BenefitInvite from '../invite/BenefitInvite'
// import InviteSkeleton from '../invite/InviteSkeleton'
// import FooterInvite from '../invite/FooterInvite'
import ButtonListMyDetailSkeleton from '../myDetail/ButtonListMyDetailSkeleton'
import FooterMyDetail from '../myDetail/FooterMyDetail'
import TabPayHistory from '../myPayHistory/TabPayHistory'
import PayHistoryContentSkeleton from '../myPayHistory/PayHistoryContentSkeleton'
import MyPayDetailSkeleton from '../myPayDetail/MyPayDetailSkeleton'
import FooterPayDetail from '../myPayDetail/FooterPayDetail'
import ButtonCounsel from '../counsel/ButtonCounsel'
import ListFAQSkeleton from '../counsel/ListFAQSkeleton'
import FooterCounsel from '../counsel/FooterCounsel'
import ContentFAQSkeleton from '../FAQ/ContentFAQSkeleton'
import ListPolicySkeleton from '../policy/ListPolicySkeleton'
import FooterPolicy from '../policy/FooterPolicy'
import ContentPolicyDetailSkeleton from '../policyDetail/ContentPolicyDetailSkeleton'
import ContentContractDetailSkeleton from '../payContractDetail/ContentContractDetailSkeleton'
import FooterContractDetail from '../payContractDetail/FooterContractDetail'
import ContentPayInfoSkeleton from '../payInfo/ContentPayInfoSkeleton'
import FooterPayInfo from '../payInfo/FooterPayInfo'
import ContentPayDetailSkeleton from '../payDetail/ContentPayDetailSkeleton'
import ContentPayProceedSkeleton from '../payProceed/ContentPayProceedSkeleton'
import FooterPayProceed from '../payProceed/FooterPayProceed'
import GasBillSkeleton from '../gasBill/GasBillSkeleton'
import ReportMoneyCalcSkeleton from '../moneyCalc/ReportMoneyCalcSkeleton'
import SavedRoundCardSkeleton from '../lottoRent/SavedRoundCardSkeleton'
import LottoLinesCardSkeleton from '../lottoRent/LottoLinesCardSkeleton'

import '../../styles/_common/HeaderSimple.css'
import '../../styles/alarm/Alarm.css'
import '../../styles/alarmSetting/AlarmSetting.css'
import '../../styles/notice/Notice.css'
import '../../styles/noticeDetail/NoticeDetail.css'
import '../../styles/coupon/Coupon.css'
// import '../../styles/point/Point.css'
// import '../../styles/invite/Invite.css'
import '../../styles/myDetail/MyDetail.css'
import '../../styles/myPayHistory/PayHistory.css'
import '../../styles/myPayDetail/PayDetail.css'
import '../../styles/counsel/Counsel.css'
import '../../styles/FAQ/FAQ.css'
import '../../styles/policy/Policy.css'
import '../../styles/policyDetail/PolicyDetail.css'
import '../../styles/payContractDetail/PayContractDetail.css'
import '../../styles/payInfo/PayInfo.css'
import '../../styles/payDetail/PayDetail.css'
import '../../styles/payProceed/PayProceed.css'
import '../../styles/payProceed/NavigatorPayProceed.css'
import '../../styles/lottoRent/SavedLottoRent.css'
import '../../styles/lottoRent/LottoRentRecords.css'

const noop = () => {}
const CATEGORY_TITLE = { house: '집', store: '가게', etc: '기타' }
const categoryOf = (search) => {
  const category = new URLSearchParams(search).get('category') || 'house'
  return CATEGORY_TITLE[category] ? category : 'house'
}

/** HeaderSimple 과 같은 마크업 (동작 없음). title 이 null 이면 제목 자리를 블록으로 */
export function SimpleHeaderShell({ title = '', action = null }) {
  return (
    <header className='headerSimple'>
      <span className='headerSimple-back' aria-hidden='true'>
        <AppImage className='back-image' src={iconBack} alt='' />
      </span>
      <div className='headerSimple-title'>
        {title === null ? <Skeleton variant='text' className='shell-title' /> : <span className='title-text'>{title}</span>}
      </div>
      {action}
    </header>
  )
}

// ---- 라우트별 셸: 각 페이지의 return 구조를 그대로 따르고 데이터 섹션만 스켈레톤 ----

const AlarmShell = () => (
  <div className='alarm'>
    <SimpleHeaderShell title='알림' action={<span className='headerSimple-readAll'>모두 읽음</span>} />
    <AlarmListSkeleton />
    <div className='alarm-footer'>
      <p className='footer-text'>7일 전 알림까지 확인할 수 있어요</p>
    </div>
  </div>
)

const AlarmSettingShell = () => (
  <div className='alarmSetting'>
    <SimpleHeaderShell title='알림 설정' />
    <div className='alarmSetting-content'>
      <ToggleListAlarmSettingSkeleton />
    </div>
    <FooterAlarmSetting />
  </div>
)

const NoticeShell = () => (
  <div className='notice'>
    <SimpleHeaderShell title='공지사항' />
    <TabNotice activeTab='전체' onTabChange={noop} keyword='' onKeywordChange={noop} />
    <ContentNoticeSkeleton />
  </div>
)

const NoticeDetailShell = () => (
  <div className='noticeDetail'>
    <SimpleHeaderShell title='공지사항' />
    <ContentNoticeDetailSkeleton />
    <NavigatorNoticeDetail loading />
  </div>
)

const CouponShell = () => (
  <div className='coupon'>
    <SimpleHeaderShell title='쿠폰' />
    <div className='coupon-content'>
      <Fee />
      <CouponListSkeleton />
    </div>
  </div>
)

// const PointShell = () => (
//   <div className='point'>
//     <SimpleHeaderShell title='적립 포인트 내역' />
//     <TabPoint activeTab='전체' onTabChange={noop} />
//     <PointHistorySkeleton />
//   </div>
// )

// const InviteShell = () => (
//   <div className='invite'>
//     <SimpleHeaderShell title='친구 초대' />
//     <div className='invite-content'>
//       <BenefitInvite />
//       <InviteSkeleton />
//     </div>
//     <FooterInvite />
//   </div>
// )

const MyDetailShell = () => (
  <div className='myDetail'>
    <SimpleHeaderShell title='' />
    <div className='myDetail-content'>
      <div className='content-profile'>
        <AppImage className='profile-image' src={userIcon} alt='' />
      </div>
      <ButtonListMyDetailSkeleton />
    </div>
    <FooterMyDetail />
  </div>
)

const MyPayHistoryShell = () => (
  <div className='payHistory'>
    <SimpleHeaderShell title='결제 내역' />
    <TabPayHistory activeTab='전체' onTabChange={noop} />
    <PayHistoryContentSkeleton />
  </div>
)

const MyPayDetailShell = () => (
  <div className='payDetail'>
    <SimpleHeaderShell title='상세 내역' />
    <MyPayDetailSkeleton />
    <FooterPayDetail />
  </div>
)

const CounselShell = () => (
  <div className='counsel'>
    <SimpleHeaderShell title='고객센터' />
    <div className='counsel-content'>
      <ButtonCounsel onButtonClick={noop} />
      <div className='content-divider'></div>
      <ListFAQSkeleton />
    </div>
    <FooterCounsel />
  </div>
)

const FAQShell = () => (
  <div className='FAQ'>
    <SimpleHeaderShell title='자주 묻는 질문' />
    <ContentFAQSkeleton />
    <FooterCounsel />
  </div>
)

const PolicyShell = () => (
  <div className='policy'>
    <SimpleHeaderShell title='약관 및 정책' />
    <div className='policy-content'>
      <div className='policy-banner'>
        <p className='banner-title'>안전한 서비스 이용을 위해</p>
        <p className='banner-description'>{brand.shortName}는 고객님의 개인정보를 안전하게 보호하고 있어요.</p>
      </div>
      <ListPolicySkeleton />
    </div>
    <FooterPolicy />
  </div>
)

const PolicyDetailShell = () => (
  <div className='policyDetail'>
    <SimpleHeaderShell title='약관 및 정책' />
    <ContentPolicyDetailSkeleton />
  </div>
)

const PayContractDetailShell = () => (
  <div className='payContractDetail'>
    <SimpleHeaderShell title='상세 내역' />
    <ContentContractDetailSkeleton />
    <FooterContractDetail />
  </div>
)

const PayInfoShell = ({ search }) => {
  const category = categoryOf(search)
  return (
    <div className='payInfo'>
      <SimpleHeaderShell title={CATEGORY_TITLE[category]} />
      <ContentPayInfoSkeleton category={category} />
      <FooterPayInfo />
    </div>
  )
}

const PayDetailShell = ({ search }) => {
  const category = categoryOf(search)
  return (
    <div className='payDetail'>
      <SimpleHeaderShell title={`${CATEGORY_TITLE[category]} 등록 상세 내역`} action={<span className='headerSimple-edit'>수정</span>} />
      <ContentPayDetailSkeleton category={category} />
    </div>
  )
}

// PayProceed: HeaderSimple(제목 없음) + 본문 스켈레톤 + 안내/동의 푸터 + 결제 버튼(금액 자리만 블록).
// NavigatorPayProceed 는 마운트 시 결제 SDK 를 불러오므로 같은 마크업의 버튼만 둔다.
const PayProceedShell = () => (
  <div className='payProceed'>
    <SimpleHeaderShell title='' />
    <ContentPayProceedSkeleton />
    <FooterPayProceed isAgreed={false} onToggleAgree={noop} />
    <div className='payProceed-navigator'>
      <button type='button' className='navigator-button' disabled>
        <Skeleton variant='text' className='skeleton-navAmount' />원 결제하기
      </button>
    </div>
  </div>
)

const SavedLottoRentShell = () => (
  <>
    <SimpleHeaderShell title='저장한 번호' />
    <div className='savedLottoRent'>
      <ul className='savedLottoRent-list'>
        {[0, 1].map((index) => (
          <li key={index}><SavedRoundCardSkeleton /></li>
        ))}
      </ul>
    </div>
  </>
)

const LottoRentRecordsShell = ({ pathname }) => {
  const raw = pathname.split('/').pop()
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw)
  return (
    <>
      <SimpleHeaderShell title={m ? `${m[1]}.${m[2]}.${m[3]}` : raw} />
      <div className='lottoRentRecords'>
        <main className='lottoRentRecords-content'>
          <section className='records-round lottoRentRecords-skeleton'>
            <Skeleton variant='text' className='skeleton-time' />
            <LottoLinesCardSkeleton />
          </section>
        </main>
      </div>
    </>
  )
}

// 순서 중요: 더 구체적인 패턴이 먼저 (예: /pay/contract/detail 이 /pay/:id 보다 먼저)
const SUB_SHELLS = [
  [/^\/alarm\/setting$/, AlarmSettingShell],
  [/^\/alarm$/, AlarmShell],
  [/^\/notice\/detail\/[^/]+$/, NoticeDetailShell],
  [/^\/notice$/, NoticeShell],
  [/^\/benefit\/coupon$/, CouponShell],
  // [/^\/benefit\/point$/, PointShell],
  // [/^\/benefit\/invite$/, InviteShell],
  [/^\/my\/detail$/, MyDetailShell],
  [/^\/my\/pay\/history\/[^/]+$/, MyPayDetailShell],
  [/^\/my\/pay\/history$/, MyPayHistoryShell],
  [/^\/my\/counsel\/FAQ\/[^/]+$/, FAQShell],
  [/^\/my\/counsel$/, CounselShell],
  [/^\/policy\/detail\/[^/]+$/, PolicyDetailShell],
  [/^\/policy$/, PolicyShell],
  [/^\/pay\/contract\/detail\/[^/]+$/, PayContractDetailShell],
  [/^\/pay\/proceed\/[^/]+$/, PayProceedShell],
  [/^\/pay\/[^/]+\/detail$/, PayDetailShell],
  [/^\/pay\/(?!contract|proceed)[^/]+$/, PayInfoShell],
  [/^\/gasbill$/, GasBillSkeleton],
  [/^\/moneycalc$/, ReportMoneyCalcSkeleton],
  [/^\/lottorent\/saved$/, SavedLottoRentShell],
  [/^\/lottorent\/records\/[^/]+$/, LottoRentRecordsShell],
]

/** 경로에 맞는 서브 화면 셸 컴포넌트. 없으면 null (호출부가 범용 셸로 대체) */
export function resolveSubShell(pathname) {
  return SUB_SHELLS.find(([pattern]) => pattern.test(pathname))?.[1] ?? null
}
