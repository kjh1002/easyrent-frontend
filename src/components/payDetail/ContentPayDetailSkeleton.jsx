import AppImage from '../_common/AppImage.jsx'
import Skeleton, { SkeletonGroup } from '../_common/Skeleton'
import iconHouse from '@img/home/house-icon.svg'
import iconStore from '@img/home/building-icon.svg'
import '../../styles/payDetail/ContentPayDetail.css'

// 실제 화면과 같은 4개 카드·라벨, 값 자리만 블록
const SECTIONS = [
  {
    title: '결제 일정',
    rows: [
      { name: '결제 유형', slot: 'payType' },
      { name: '승인 일시', slot: 'payDay' },
      { name: '월세 납부일', slot: 'date' },
    ],
  },
  {
    title: '임대인 정보',
    rows: [
      { name: '이름', slot: 'name' },
      { name: '은행', slot: 'name' },
      { name: '계좌 번호', slot: 'account' },
    ],
  },
  { title: '통장 표시 정보', rows: [{ name: '통장에 표시될 이름', slot: 'alias' }] },
  {
    title: '결제 정보',
    rows: [
      { name: '월세 금액', slot: 'amount' },
      { name: '관리비', slot: 'amount' },
      { name: '합계', slot: 'total', highlight: true },
    ],
  },
]

/** 월세 상세(결제 정보) 로딩 상태 — 배너 배경·아이콘·카드·라벨·삭제 버튼은 실제 그대로, 값 자리만 블록 */
export default function ContentPayDetailSkeleton({ category }) {
  return (
    <SkeletonGroup className='payDetail-content payDetail-skeleton' label='월세 상세 정보를 불러오는 중'>
      <div className='content-address'>
        <AppImage className='address-icon' src={category === 'store' ? iconStore : iconHouse} alt='' />
        <div className='address-text'>
          <Skeleton variant='text' className='on-primary skeleton-address' />
          <Skeleton variant='text' className='on-primary skeleton-addressDetail' />
        </div>
      </div>
      {SECTIONS.map((section) => (
        <div key={section.title} className='content-container'>
          <div className='container-title'>
            <p className='title-text'>{section.title}</p>
          </div>
          {section.rows.map((row) => (
            <div key={row.name} className='container-text'>
              <p className={`text-name${row.highlight ? ' highlight' : ''}`}>{row.name}</p>
              <Skeleton variant='text' className={`skeleton-${row.slot}`} />
            </div>
          ))}
        </div>
      ))}
      <button className='content-delete' type='button' disabled>등록 내역 삭제하기</button>
    </SkeletonGroup>
  )
}
