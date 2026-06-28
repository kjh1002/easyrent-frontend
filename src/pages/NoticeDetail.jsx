import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import HeaderSimple from '../components/_common/HeaderSimple'
import ContentNoticeDetail from '../components/noticeDetail/ContentNoticeDetail'
import NavigatorNoticeDetail from '../components/noticeDetail/NavigatorNoticeDetail'
import { getNoticeDetail } from '../js/apis/notice/notice'

import '../styles/noticeDetail/NoticeDetail.css'

export default function NoticeDetail() {
  const { id } = useParams()
  const [notice, setNotice] = useState(null)
  const [prevNotice, setPrevNotice] = useState(null)
  const [nextNotice, setNextNotice] = useState(null)

  useEffect(() => {
    const fetchNoticeDetail = async () => {
      const data = await getNoticeDetail(id)
      setNotice(data.notice)
      setPrevNotice(data.prevNotice)
      setNextNotice(data.nextNotice)
    }
    fetchNoticeDetail()
  }, [id])

  return (
    <div className='noticeDetail'>
      <HeaderSimple title='공지사항' url='/notice'/>
      <ContentNoticeDetail notice={notice} />
      <NavigatorNoticeDetail prevNotice={prevNotice} nextNotice={nextNotice} />
    </div>
  )
}
