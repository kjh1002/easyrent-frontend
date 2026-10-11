import AppImage from '../_common/AppImage.jsx'
import Skeleton, { SkeletonGroup } from '../_common/Skeleton'
import iconHeartSmallOutline from '@img/lottoRent/iconHeartSmallOutline.svg'
import iconPlus from '@img/lottoRent/iconPlus.svg'

import '../../styles/lottoRent/SavedLottoRent.css'

const LINE_LABELS = ['A', 'B', 'C']
const NUMBERS_PER_LINE = 6

/** 저장한 회차 카드 로딩 상태 — 줄 라벨·보너스 + 아이콘·하트는 실제 그대로, 일시/줄 수/번호 공만 블록 */
export default function SavedRoundCardSkeleton() {
  return (
    <SkeletonGroup className='savedRoundCard savedRoundCard-skeleton' label='저장한 번호를 불러오는 중'>
      <header className='savedRoundCard-header'>
        <Skeleton variant='text' className='skeleton-date' />
        <Skeleton variant='text' className='skeleton-count' />
      </header>

      <ul className='savedRoundCard-lines'>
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
              <AppImage src={iconHeartSmallOutline} alt='' />
            </span>
          </li>
        ))}
      </ul>
    </SkeletonGroup>
  )
}
