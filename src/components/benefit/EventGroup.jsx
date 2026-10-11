import imgChevronRightGray from '@img/home/chevron-right-gray.svg'
import iconInvite from '@img/benefit/eventInvite.svg'
import iconRecurring from '@img/benefit/eventRecurring.svg'
import iconFirstpay from '@img/benefit/eventFirstpay.svg'
import '../../styles/benefit/EventGroup.css'
import { Link } from 'react-router-dom'
import partyIcon from '@img/benefit/partyIcon.svg'
import ticketIcon from '@img/ad/ticket-icon.svg'
import percentIcon from '@img/ad/percent-icon.svg'

// 이벤트 iconUrl 이 짧은 키면 앱 번들 아이콘을, URL 이면 그대로 쓴다 (BenefitEventInitializer 참고)
const BUNDLED_ICONS = { party: partyIcon, ticket: ticketIcon, percent: percentIcon }
const resolveIcon = (iconUrl) => BUNDLED_ICONS[iconUrl] ?? iconUrl

// 혜택 이벤트 목데이터 (3종). 추후 getEvents() 연동 시 동일 형태로 교체.
const MOCK_EVENTS = [
  {
    id: 'invite',
    iconUrl: iconInvite,
    title: '친구 초대 이벤트',
    badge: '상시 진행',
    description: '친구 초대 시 5,000P + 친구는 1% 할인',
    link: '/invite',
  },
  {
    id: 'recurring',
    iconUrl: iconRecurring,
    title: '정기 결제 혜택',
    badge: '진행 중',
    description: '3개월 연속 결제 시 수수료 0.5% 추가 할인',
    link: '#',
  },
  {
    id: 'firstpay',
    iconUrl: iconFirstpay,
    title: '첫 결제 포인트 2배',
    badge: '종료 예정',
    description: '첫 결제 시 포인트 2배 적립 (최대 10,000P)',
    link: '#',
  },
]

export default function EventGroup() {
  const events = MOCK_EVENTS

  return (
    <div className='benefit-eventGroup'>
      {events.map((event) => (
        <Link key={event.id} className='eventGroup-item' to={event.link}>
          <div className='item-content'>
            <img className='item-icon' src={resolveIcon(event.iconUrl)} />
            <div className='item-text'>
              <div className='text-titleRow'>
                <p className='titleRow-title'>{event.title}</p>
                <div className='titleRow-badge'>
                  <span className='badge-text'>{event.badge}</span>
                </div>
              </div>
              <p className='text-description'>{event.description}</p>
            </div>
          </div>
          <button className='item-button'>
            <img className='button-icon' src={imgChevronRightGray} />
          </button>
        </Link>
      ))}
    </div>
  )
}
