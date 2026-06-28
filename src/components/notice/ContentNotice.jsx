import { Link } from 'react-router-dom'

import '../../styles/notice/ContentNotice.css'

export default function ContentNotice({ notices, animationKey }) {
  return (
    <div className='notice-content' key={animationKey}>
      <div className='notice-noticeList'>
        {notices.map(notice => (
          <Link key={notice.id} className='notice-container' to={`/notice/detail/${notice.id}`}>
            <div className='container-title'>
              <p className='title-text'>{notice.title}</p>
              <div className='title-badge' style={{ display: notice.isNew ? 'block' : 'none' }} />
            </div>
            <p className='container-date'>{notice.date}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
