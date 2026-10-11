import AppImage from '../_common/AppImage.jsx'
import arrowMenu from '@img/notice/arrowMenu.svg'
import arrowMenuOff from '@img/notice/arrowMenuOff.svg'
import { Link } from 'react-router-dom'
import Skeleton from '../_common/Skeleton'

import '../../styles/noticeDetail/NavigatorNoticeDetail.css'

export default function NavigatorNoticeDetail({ prevNotice, nextNotice, loading = false }) {
  // 로딩 중: 활성 버튼 모양 그대로, 제목 자리만 블록 (링크 없음)
  if (loading) {
    return (
      <div className='noticeDetail-navigator' aria-hidden='true'>
        <div className='navigator-button'>
          <AppImage className='button-icon up' src={arrowMenu} alt="" />
          <div className='button-text'>
            <p className='text-info'>이전글</p>
            <Skeleton variant='text' className='skeleton-title' />
          </div>
        </div>
        <div className='navigator-button'>
          <AppImage className='button-icon down' src={arrowMenu} alt="" />
          <div className='button-text'>
            <p className='text-info'>다음글</p>
            <Skeleton variant='text' className='skeleton-title' />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className='noticeDetail-navigator'>
      {prevNotice ? (
        <Link className='navigator-button' to={`/notice/detail/${prevNotice.id}`}>
          <img className='button-icon up' src={arrowMenu} alt="" />
          <div className='button-text'>
            <p className='text-info'>이전글</p>
            <p className='text-title'>{prevNotice.title}</p>
          </div>
        </Link>
      ) : (
        <div className='navigator-button off'>
          <img className='button-icon up' src={arrowMenuOff} alt="" />
          <div className='button-text'>
            <p className='text-info'>이전글이 없습니다</p>
          </div>
        </div>
      )}
      {nextNotice ? (
        <Link className='navigator-button' to={`/notice/detail/${nextNotice.id}`}>
          <img className='button-icon down' src={arrowMenu} alt="" />
          <div className='button-text'>
            <p className='text-info'>다음글</p>
            <p className='text-title'>{nextNotice.title}</p>
          </div>
        </Link>
      ) : (
        <div className='navigator-button off'>
          <img className='button-icon down' src={arrowMenuOff} alt="" />
          <div className='button-text'>
            <p className='text-info'>다음글이 없습니다</p>
          </div>
        </div>
      )}
    </div>
  )
}
