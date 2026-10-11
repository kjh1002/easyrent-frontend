import AppImage from '../_common/AppImage.jsx'
import Skeleton, { SkeletonGroup } from '../_common/Skeleton'
import arrowGray from '@img/home/chevron-right-gray.svg'

import '../../styles/policy/ListPolicy.css'

// 그룹별 행 수 (필수 약관 3개, 선택 약관 2개가 일반적)
const GROUPS = [3, 2]

/** 약관·정책 목록 로딩 상태 — 실제 그룹/행 구조 그대로, 그룹명·약관명·설명 자리만 블록 */
export default function ListPolicySkeleton() {
  return (
    <SkeletonGroup className='policy-listPolicy listPolicy-skeleton' label='약관 목록을 불러오는 중'>
      {GROUPS.map((rows, groupIndex) => (
        <div className='listPolicy-container' key={groupIndex}>
          <Skeleton variant='text' className='skeleton-group' />
          <div className='container-policy'>
            {Array.from({ length: rows }, (_, index) => (
              <div className='policy-container' key={index}>
                <div className='container-text'>
                  <Skeleton variant='text' className='skeleton-title' />
                  <Skeleton variant='text' className='skeleton-description' />
                </div>
                <AppImage className='container-icon' src={arrowGray} alt='' />
              </div>
            ))}
          </div>
        </div>
      ))}
    </SkeletonGroup>
  )
}
