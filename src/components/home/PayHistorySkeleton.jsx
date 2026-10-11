import Skeleton, { SkeletonGroup } from '../_common/Skeleton'
import '../../styles/home/PayHistory.css'

const ROWS = 3

export default function PayHistorySkeleton() {
  return (
    <SkeletonGroup className='home-paymentHistory paymentHistory-skeleton' label='최근 결제 내역을 불러오는 중'>
      <div className='paymentHistory-header'>
        <p className='header-title'>최근 결제 내역</p>
        <Skeleton variant='text' className='skeleton-more' />
      </div>
      <div className='paymentHistory-list'>
        {Array.from({ length: ROWS }, (_, index) => (
          <div key={index}>
            <div className='list-item'>
              <div className='item-row'>
                <Skeleton variant='text' className='skeleton-address' />
                <Skeleton variant='text' className='skeleton-amount' />
              </div>
              <div className='item-row'>
                <Skeleton variant='text' className='skeleton-date' />
                <Skeleton variant='text' className='skeleton-status' />
              </div>
            </div>
            {index < ROWS - 1 && <hr className='list-divider' />}
          </div>
        ))}
      </div>
    </SkeletonGroup>
  )
}
