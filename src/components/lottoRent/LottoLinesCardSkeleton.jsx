import AppImage from '../_common/AppImage.jsx'
import Skeleton, { SkeletonGroup } from '../_common/Skeleton'
import iconHeartChip from '@img/lottoRent/iconHeartChip.svg'
import iconHeartSmallOutline from '@img/lottoRent/iconHeartSmallOutline.svg'
import iconPlus from '@img/lottoRent/iconPlus.svg'

import '../../styles/lottoRent/LottoLinesCard.css'

const LINE_LABELS = ['A', 'B', 'C', 'D', 'E']
const NUMBERS_PER_LINE = 6

/** 로또 번호 카드 로딩 상태 — 전체 저장 버튼·줄 라벨·보너스 + 아이콘·하트는 실제 그대로, 번호 공만 원형 블록 */
export default function LottoLinesCardSkeleton() {
  return (
    <SkeletonGroup className='lottoLinesCard lottoLinesCard-skeleton' label='번호를 불러오는 중'>
      <button type='button' className='card-saveAll' disabled>
        <AppImage className='saveAll-icon' src={iconHeartChip} alt='' />
        <span className='saveAll-text'>전체 저장</span>
      </button>

      <ul className='card-lines'>
        {LINE_LABELS.map((label) => (
          <li key={label} className='line'>
            <span className='line-label'>{label}</span>
            <div className='line-numbers'>
              {Array.from({ length: NUMBERS_PER_LINE }, (_, index) => (
                <Skeleton key={index} variant='circle' className='skeleton-number' />
              ))}
              <AppImage className='line-plus' src={iconPlus} alt='' />
              <Skeleton variant='circle' className='skeleton-number' />
            </div>
            <span className='line-like' aria-hidden='true'>
              <AppImage className='like-icon' src={iconHeartSmallOutline} alt='' />
            </span>
          </li>
        ))}
      </ul>
    </SkeletonGroup>
  )
}
