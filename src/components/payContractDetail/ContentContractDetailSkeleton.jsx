import AppImage from '../_common/AppImage.jsx'
import Skeleton, { SkeletonGroup } from '../_common/Skeleton'
import iconSuccess from '@img/pay/iconSuccess.svg'
import '../../styles/payContractDetail/ContentContractDetail.css'

// 실제 화면과 같은 5개 카드·라벨, 값 자리만 블록
const SECTIONS = [
  { title: '임차인 정보', rows: [{ name: '이름', slot: 'name' }] },
  {
    title: '집주인 정보',
    rows: [
      { name: '이름', slot: 'name' },
      { name: '예금주', slot: 'name' },
      { name: '계좌번호', slot: 'account' },
    ],
  },
  {
    title: '주소 정보',
    rows: [
      { name: '주소', slot: 'address' },
      { name: '상세주소', slot: 'addressDetail' },
    ],
  },
  {
    title: '결제 정보',
    rows: [
      { name: '결제 유형', slot: 'payType' },
      { name: '결제일', slot: 'payDay' },
    ],
  },
  {
    title: '월세 정보',
    rows: [
      { name: '월세 금액', slot: 'amount' },
      { name: '관리비', slot: 'amount' },
      { name: '총 결제 금액', slot: 'total', highlight: true },
    ],
  },
]

/** 월세 정보 상세 로딩 상태 — 완료 안내·카드·라벨은 실제 그대로, 값 자리만 블록 */
export default function ContentContractDetailSkeleton() {
  return (
    <SkeletonGroup className='contractDetail-content contractDetail-skeleton' label='월세 정보를 불러오는 중'>
      <div className='content-title'>
        <AppImage className='title-icon' src={iconSuccess} alt='' />
        <p className='title-name'>월세 정보 등록을 완료했어요</p>
        <p className='title-desciption'>등록하신 내용을 확인해주세요</p>
      </div>

      <div className='content-container'>
        {SECTIONS.map((section) => (
          <div key={section.title} className='container-info'>
            <div className='info-title'>
              <p className='title-text'>{section.title}</p>
            </div>
            <div className='info-infoList'>
              {section.rows.map((row) => (
                <div key={row.name} className={`info-container${row.highlight ? ' highlight' : ''}`}>
                  <p className='info-name'>{row.name}</p>
                  <div className='info-descriptionContainer'>
                    <Skeleton variant='text' className={`skeleton-${row.slot}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SkeletonGroup>
  )
}
