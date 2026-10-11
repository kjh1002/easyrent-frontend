import Skeleton, { SkeletonGroup } from '../_common/Skeleton'
import '../../styles/myPayDetail/ContentPayDetail.css'

function RowSkeleton({ label, slot }) {
  return (
    <div className='payDetail-cardRow'>
      <p className='payDetail-cardLabel'>{label}</p>
      <Skeleton variant='text' className={`skeleton-value ${slot}`} />
    </div>
  )
}

function CardHeader({ title, sub = false }) {
  return (
    <div className={`payDetail-cardHeader${sub ? ' payDetail-cardHeaderSub' : ''}`}>
      <p className='payDetail-cardTitle'>{title}</p>
      <div className='payDetail-cardDivider' />
    </div>
  )
}

/**
 * 결제 상세(마이 > 결제 내역 상세) 로딩 상태.
 * 카드·제목·구분선·라벨은 고정이므로 실제 그대로, 금액/상태 배지/결제번호/각 값 자리만 블록.
 * 상태 안내 박스와 취소 버튼은 상태에 따라 존재 여부가 달라져 제외.
 */
export default function ContentPayDetailSkeleton() {
  return (
    <SkeletonGroup className='payDetail-content payDetail-skeleton' label='결제 상세를 불러오는 중'>
      <div className='payDetail-summary'>
        <div className='payDetail-summaryTop'>
          <Skeleton variant='text' className='skeleton-amount' />
          <Skeleton variant='rect' className='skeleton-badge' />
        </div>
        <Skeleton variant='text' className='skeleton-id' />
      </div>

      <div className='payDetail-card'>
        <CardHeader title='결제 정보' />
        <div className='payDetail-cardBody'>
          <RowSkeleton label='결제 유형' slot='skeleton-type' />
          <RowSkeleton label='승인 일시' slot='skeleton-datetime' />
          <RowSkeleton label='월세 납부일' slot='skeleton-day' />
        </div>
      </div>

      <div className='payDetail-card'>
        <CardHeader title='결제 수단' />
        <div className='payDetail-cardBody'>
          <RowSkeleton label='결제 방법' slot='skeleton-method' />
          <RowSkeleton label='카드 번호' slot='skeleton-number' />
          <RowSkeleton label='승인번호' slot='skeleton-approval' />
        </div>
      </div>

      <div className='payDetail-card'>
        <CardHeader title='금액 상세' />
        <div className='payDetail-cardBody payDetail-cardBodyAmount'>
          <RowSkeleton label='월세' slot='skeleton-money' />
          <RowSkeleton label='관리비' slot='skeleton-money' />
          <RowSkeleton label='수수료' slot='skeleton-fee' />
          <div className='payDetail-cardTotal'>
            <p className='payDetail-cardTotalLabel'>총 결제 금액</p>
            <Skeleton variant='text' className='skeleton-total' />
          </div>
        </div>
      </div>

      <div className='payDetail-card'>
        <CardHeader title='임차인 정보' />
        <div className='payDetail-cardBody'>
          <RowSkeleton label='이름' slot='skeleton-name' />
          <RowSkeleton label='주소' slot='skeleton-address' />
        </div>

        <CardHeader title='수취인 정보' sub />
        <div className='payDetail-cardBody'>
          <RowSkeleton label='이름' slot='skeleton-name' />
          <RowSkeleton label='은행' slot='skeleton-bank' />
          <RowSkeleton label='계좌번호' slot='skeleton-number' />
        </div>
      </div>
    </SkeletonGroup>
  )
}
