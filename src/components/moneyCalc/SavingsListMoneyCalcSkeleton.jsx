import Skeleton, { SkeletonGroup } from '../_common/Skeleton'
import '../../styles/moneyCalc/SavingsListMoneyCalc.css'

const ROWS = 3
const TAGS_PER_CARD = 3

/** 적금 상품 목록 로딩 상태 — 실제 .product-card 구조 그대로, 은행/상품명/금리/태그 자리만 블록 ("최고 연" 라벨은 실제) */
export default function SavingsListMoneyCalcSkeleton() {
  return (
    <SkeletonGroup className='savingsListMoneyCalc-list savingsList-skeleton' label='적금 상품을 불러오는 중'>
      {Array.from({ length: ROWS }, (_, index) => (
        <div key={index} className='product-card'>
          <div className='product-head'>
            <div className='product-name'>
              <Skeleton variant='text' className='skeleton-bank' />
              <Skeleton variant='text' className='skeleton-name' />
            </div>
            <div className='product-rate'>
              <p className='rate-label'>최고 연</p>
              <Skeleton variant='text' className='skeleton-rate' />
            </div>
          </div>
          <div className='product-tags'>
            {Array.from({ length: TAGS_PER_CARD }, (_, tagIndex) => (
              <Skeleton key={tagIndex} variant='rect' className='skeleton-tag' />
            ))}
          </div>
        </div>
      ))}
    </SkeletonGroup>
  )
}
