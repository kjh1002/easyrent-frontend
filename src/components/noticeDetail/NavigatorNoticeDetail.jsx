import arrowMenu from '@img/notice/arrowMenu.svg'
import arrowMenuOff from '@img/notice/arrowMenuOff.svg'
import { Link } from 'react-router-dom'

import '../../styles/noticeDetail/NavigatorNoticeDetail.css'

export default function NavigatorNoticeDetail({ prevNotice, nextNotice }) {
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
