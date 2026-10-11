import Skeleton, { SkeletonGroup } from '../_common/Skeleton'

import '../../styles/invite/CodeInvite.css'
import '../../styles/invite/LinkInvite.css'
import '../../styles/invite/StatusInvite.css'

/**
 * 친구 초대 로딩 상태 — 코드/링크/현황 세 섹션을 실제 구조·클래스 그대로 렌더.
 * 제목·설명·버튼은 고정이므로 실제 그대로(버튼은 disabled), 초대 코드·링크·인원·포인트 값만 블록.
 * 세 섹션은 실제처럼 .invite-content 의 형제 요소로 두어 absolute/margin 배치가 그대로 유지된다.
 */
export default function InviteSkeleton() {
  return (
    <>
      <SkeletonGroup className='invite-codeSection codeInvite-skeleton' label='초대 코드를 불러오는 중'>
        <p className='invite-codeTitle'>나의 초대 코드</p>
        <div className='invite-codeDisplay'>
          <Skeleton variant='text' className='skeleton-code' />
          <p className='invite-codeDescription'>친구에게 이 코드를 알려주세요</p>
        </div>
        <button type='button' className='invite-codeCopyButton' disabled>코드 복사하기</button>
      </SkeletonGroup>

      <SkeletonGroup className='invite-linkSection linkInvite-skeleton' label='초대 링크를 불러오는 중'>
        <p className='invite-linkTitle'>초대 링크 공유</p>
        <div className='invite-linkDisplay'>
          <Skeleton variant='text' className='skeleton-link' />
          <button type='button' className='invite-linkCopyButton' disabled>복사</button>
        </div>
        <button type='button' className='invite-shareButton' disabled>공유하기</button>
      </SkeletonGroup>

      <SkeletonGroup className='invite-statusSection statusInvite-skeleton' label='초대 현황을 불러오는 중'>
        <p className='invite-statusTitle'>초대 현황</p>
        <div className='invite-statusList'>
          <div className='invite-statusItem'>
            <span className='invite-statusLabel'>총 초대 인원</span>
            <Skeleton variant='text' className='skeleton-count' />
          </div>
          <hr className='invite-divider' />
          <div className='invite-statusItem'>
            <span className='invite-statusLabel'>적립 포인트</span>
            <Skeleton variant='text' className='skeleton-points' />
          </div>
        </div>
      </SkeletonGroup>
    </>
  )
}
