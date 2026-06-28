import Fuse from 'fuse.js'

import brand from '@brand'

export const GREETING = `안녕하세요, ${brand.shortName} 고객센터 AI 챗봇입니다!\n궁금하신 내용을 입력하시거나 아래 빠른 질문을 선택해 주세요.`

const BOT_ANSWERS = [
  {
    keywords: ["결제 수수료 안내", "수수료", "결제 수수료"],
    answer: "결제 수수료는 결제 수단에 따라 다릅니다.\n\n• 신용카드: 2.5%\n• 계좌이체: 1.0%\n• 간편결제: 1.5%\n\n자세한 내용은 결제 설정에서 확인하실 수 있습니다.",
  },
  {
    keywords: ["결제 취소 방법", "결제 취소", "취소", "환불"],
    answer: "결제 취소는 아래 절차로 진행됩니다.\n\n1. 마이페이지 > 결제 내역으로 이동\n2. 취소할 결제 건을 선택\n3. '결제 취소' 버튼 클릭\n\n결제 후 7일 이내에만 취소가 가능합니다.",
  },
  {
    keywords: ["포인트 적립 방법", "포인트", "적립"],
    answer: "포인트는 다음과 같이 적립됩니다.\n\n• 결제 시: 결제 금액의 1% 자동 적립\n• 리뷰 작성: 건당 50포인트\n• 출석 체크: 일 10포인트\n\n적립된 포인트는 1,000포인트부터 사용 가능합니다.",
  },
  {
    keywords: ["쿠폰 사용법", "쿠폰", "할인"],
    answer: "쿠폰 사용 방법을 안내드립니다.\n\n1. 마이페이지 > 쿠폰함에서 보유 쿠폰 확인\n2. 결제 시 쿠폰 선택란에서 적용\n3. 할인 금액 확인 후 결제 진행\n\n쿠폰은 중복 사용이 불가하며, 유효기간을 꼭 확인해 주세요.",
  },
  {
    keywords: ["전화 상담 연결", "전화", "상담", "고객센터", "연락처"],
    answer: `전화 상담을 원하시면 아래 번호로 연락해 주세요.\n\n📞 고객센터: ${brand.contact.csPhone}\n⏰ 운영시간: 평일 09:00 ~ 18:00\n(점심시간 12:00 ~ 13:00)\n\n주말 및 공휴일은 휴무입니다.`,
  },
  {
    keywords: ["처음으로", "처음"],
    answer: GREETING,
  },
]

const fuse = new Fuse(BOT_ANSWERS, {
  keys: ['keywords'],
  threshold: 0.6,
  includeScore: true,
})

const DEFAULT_ANSWER = `죄송합니다.\n해당 질문은 아직 학습되지 않았어요.\n\n자세한 안내가 필요하시면 아래 채널로 고객센터에 문의해 주세요.\n\n📧 ${brand.contact.email}\n💬 카카오톡 채널: ${brand.contact.kakaoChannel}\n⏰ 평일 09:00 - 18:00\n     (주말/공휴일 제외)\n\n다른 궁금하신 점이 있으신가요?`

export const SUGGESTIONS = ["처음으로", "결제 수수료 안내", "결제 취소 방법", "포인트 적립 방법", "쿠폰 사용법", "전화 상담 연결"]

export function getTime() {
  const now = new Date()
  const hours = now.getHours()
  const minutes = now.getMinutes().toString().padStart(2, '0')
  const period = hours < 12 ? '오전' : '오후'
  const displayHours = hours > 12 ? hours - 12 : hours === 0 ? 12 : hours
  return `${period} ${displayHours}:${minutes}`
}

export function getBotReply(text) {
  const trimmed = text.trim()
  const results = fuse.search(trimmed)
  return results.length > 0 ? results[0].item.answer : DEFAULT_ANSWER
}
