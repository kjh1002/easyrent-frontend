import '../../styles/noticeDetail/ContentNoticeDetail.css'

export default function ContentNoticeDetail({ notice }) {
  if (!notice) return null

  return (
    <div className='noticeDetail-content'>
      <div className='content-title'>
        <div className='title-badge' style={{ display: notice.isNew ? 'block' : 'none' }}>NEW</div>
        <div className='title-text'>
          <p className='text-name'>{notice.title}</p>
          <p className='text-date'>{notice.date}</p>
        </div>
      </div>
      <div className='content-main'>
        <pre className='main-text'>{notice.content}</pre>
      </div>
    </div>
  )
}
