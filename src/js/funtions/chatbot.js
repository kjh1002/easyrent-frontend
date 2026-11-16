import Fuse from 'fuse.js'

import brand from '@brand'

export const GREETING = `안녕하세요, ${brand.shortName} 고객센터 AI 챗봇입니다!\n궁금하신 내용을 입력하시거나 아래 빠른 질문을 선택해 주세요.`

const BOT_ANSWERS = [
  {
    keywords: ["결제 수수료 안내", "수수료", "결제 수수료"],
    answer: "이지렌트 수수료는 정산 방식에 따라 달라요.\n\n• 일반정산: 2.9%\n• 선정산: 3.9% (당일 송금, 또는 납부일 전에 은행 영업일이 없는 경우)\n\n수수료에는 부가세 10%가 별도로 붙어요. 월세·관리비 원금에는 붙지 않아요.\n예) 100만원 결제 시 일반정산 1,031,900원 / 선정산 1,042,900원\n\n쿠폰을 쓰면 수수료율을 낮출 수 있어요. 내 수수료는 페이 탭에서 확인해 주세요.",
    answerOff: "이지렌트 수수료는 2.9%예요.\n\n수수료에는 부가세 10%가 별도로 붙어요. 월세·관리비 원금에는 붙지 않아요.\n예) 100만원 결제 시 1,031,900원\n\n결제는 납부일 전 영업일까지 해 주세요. 납부일 당일이나 납부일까지 은행 영업일이 없는 날에는 결제할 수 없어요.\n\n쿠폰을 쓰면 수수료율을 낮출 수 있어요. 내 수수료는 페이 탭에서 확인해 주세요.",
  },
  {
    keywords: ["결제 취소 방법", "결제 취소", "취소", "환불"],
    answer: "결제 취소는 정산 방식에 따라 달라요.\n\n• 일반정산: 납부일 전날 23:00까지 취소할 수 있어요.\n• 선정산: 취소할 수 없어요.\n• 납부일 당일이거나 송금이 시작된 뒤에는 취소가 안 되고, 임대인과 직접 정산하셔야 해요.\n\n취소 방법\n1. 마이 > 결제 내역으로 이동\n2. 취소할 결제 건을 선택\n3. '결제 취소' 버튼 클릭\n\n환불은 카드사에 따라 영업일 기준 3~7일 걸릴 수 있어요.",
    answerOff: "결제 취소는 납부일 전날 23:00까지 할 수 있어요.\n\n납부일 당일이거나 송금이 시작된 뒤에는 취소가 안 되고, 임대인과 직접 정산하셔야 해요.\n\n취소 방법\n1. 마이 > 결제 내역으로 이동\n2. 취소할 결제 건을 선택\n3. '결제 취소' 버튼 클릭\n\n환불은 카드사에 따라 영업일 기준 3~7일 걸릴 수 있어요.",
  },
  // [포인트 종료 2026-10] 포인트 안내 중단
  // {
  //   keywords: ["포인트 적립 방법", "포인트", "적립"],
  //   answer: "결제가 완료되면 결제한 수수료(부가세 포함)의 1%가 포인트로 적립돼요.\n\n• 쿠폰과 포인트를 쓴 뒤 실제로 결제한 수수료가 기준이에요.\n• 수수료가 0원인 결제는 적립되지 않아요.\n• 1P = 1원, 1,000P부터 수수료 결제에 쓸 수 있어요.\n• 포인트에는 유효기간이 없어요.\n\n결제를 취소하면 적립된 포인트는 회수되고, 사용한 포인트는 복원돼요.",
  // },
  {
    keywords: ["쿠폰 사용법", "쿠폰", "할인"],
    answer: "쿠폰 사용 방법을 안내드려요.\n\n1. 혜택 > 쿠폰함에서 보유 쿠폰 확인\n2. 결제할 때 쿠폰을 선택하면 수수료율이 낮아져요\n3. 할인된 수수료를 확인하고 결제\n\n쿠폰은 결제 한 건에 한 장만 쓸 수 있어요.",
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

const DEFAULT_ANSWER = `죄송합니다.\n해당 질문은 아직 학습되지 않았어요.\n\n자세한 안내가 필요하시면 아래 채널로 고객센터에 문의해 주세요.\n\n📞 ${brand.contact.csPhone}\n📧 ${brand.contact.email}\n⏰ 평일 09:00 - 18:00\n     (점심시간 12:00 - 13:00, 주말/공휴일 제외)\n\n다른 궁금하신 점이 있으신가요?`

export const SUGGESTIONS = ["처음으로", "결제 수수료 안내", "결제 취소 방법", /* "포인트 적립 방법", */ "쿠폰 사용법", "전화 상담 연결"]

export function getTime() {
  const now = new Date()
  const hours = now.getHours()
  const minutes = now.getMinutes().toString().padStart(2, '0')
  const period = hours < 12 ? '오전' : '오후'
  const displayHours = hours > 12 ? hours - 12 : hours === 0 ? 12 : hours
  return `${period} ${displayHours}:${minutes}`
}

/** preSettlementEnabled 가 false 면 선정산을 뺀 답변(answerOff)이 있는 항목은 그것으로 답한다. */
export function getBotReply(text, preSettlementEnabled = true) {
  const trimmed = text.trim()
  const results = fuse.search(trimmed)
  if (results.length === 0) return DEFAULT_ANSWER
  const { answer, answerOff } = results[0].item
  return !preSettlementEnabled && answerOff ? answerOff : answer
}
