// 백엔드가 내려주는 아이콘(iconUrl)을 앱 번들 아이콘으로 바꾼다.
// - 짧은 키(party, ticket, percent): 혜택존 이벤트 (BenefitEventInitializer)
// - '/ad/<이름>.svg' URL: 이 서비스 도메인엔 /ad 정적 파일이 없어 그대로 쓰면 깨진다 → 같은 이름의 번들 아이콘 사용
import eventInvite from '@img/benefit/eventInvite.svg'
import eventFirstpay from '@img/benefit/eventFirstpay.svg'
import eventRecurring from '@img/benefit/eventRecurring.svg'
import calendarIcon from '@img/ad/calendar-icon.svg'
import clockIcon from '@img/ad/clock-icon.svg'
import fireworkIcon from '@img/ad/firework-icon.svg'
import heartIcon from '@img/ad/heart-icon.svg'
import percentIcon from '@img/ad/percent-icon.svg'
import sendIcon from '@img/ad/send-icon.svg'
import ticketIcon from '@img/ad/ticket-icon.svg'

const BY_KEY = { party: eventInvite, ticket: eventFirstpay, percent: eventRecurring }
const BY_FILE = {
  'calendar-icon.svg': calendarIcon,
  'clock-icon.svg': clockIcon,
  'firework-icon.svg': fireworkIcon,
  'heart-icon.svg': heartIcon,
  'percent-icon.svg': percentIcon,
  'send-icon.svg': sendIcon,
  'ticket-icon.svg': ticketIcon,
}

export function resolveAdIcon(iconUrl) {
  if (!iconUrl) return iconUrl
  if (BY_KEY[iconUrl]) return BY_KEY[iconUrl]
  const match = /\/ad\/([\w-]+\.svg)$/.exec(iconUrl)
  return (match && BY_FILE[match[1]]) || iconUrl
}
