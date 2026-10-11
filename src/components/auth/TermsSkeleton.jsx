import AppImage from '../_common/AppImage.jsx'
import Skeleton, { SkeletonGroup } from '../_common/Skeleton'
import iconCheckAll from '@img/signUp/iconCheckAll.svg'
import iconCheck from '@img/signUp/iconCheck.svg'
import iconArrow from '@img/signUp/iconArrow.svg'
import '../../styles/auth/Terms.css'

const ROW_SLOTS = ['skeleton-term wide', 'skeleton-term', 'skeleton-term medium']

/**
 * 약관 동의 목록 로딩 상태.
 * 전체동의 행·체크 아이콘·상세 화살표·다음 버튼은 고정이므로 실제 그대로(동작 없음), 약관명 자리만 블록.
 * 실제 트리처럼 .terms-contents 와 .term-button 을 .signUp-terms 의 형제로 렌더한다.
 */
export default function TermsSkeleton() {
  return (
    <>
      <SkeletonGroup className='terms-contents terms-skeleton' label='약관 목록을 불러오는 중'>
        <div className='contents-allAgree'>
          <div className='allAgree-check'>
            <AppImage src={iconCheckAll} alt='' />
          </div>
          <p className='allAgree-text'>전체동의</p>
        </div>

        <div className='contents-list'>
          {ROW_SLOTS.map((slot, index) => (
            <div className='list-item' key={index}>
              <div className='item-left'>
                <div className='item-check'>
                  <AppImage className='check-image' src={iconCheck} alt='' />
                </div>
                <Skeleton variant='text' className={slot} />
              </div>
              <div className='item-arrow'>
                <AppImage className='arrow-image' src={iconArrow} alt='' />
              </div>
            </div>
          ))}
        </div>
      </SkeletonGroup>

      <button className='term-button' type='button' disabled>다음</button>
    </>
  )
}
