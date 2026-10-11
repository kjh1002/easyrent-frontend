import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import HeaderSimple from '../components/_common/HeaderSimple'
import ContentNoticeDetail from '../components/noticeDetail/ContentNoticeDetail'
import ContentNoticeDetailSkeleton from '../components/noticeDetail/ContentNoticeDetailSkeleton'
import NavigatorNoticeDetail from '../components/noticeDetail/NavigatorNoticeDetail'
import { getNoticeDetail } from '../js/apis/notice/notice'

import '../styles/noticeDetail/NoticeDetail.css'

export default function NoticeDetail() {
  const { id } = useParams()
  const [notice, setNotice] = useState(null)
  const [prevNotice, setPrevNotice] = useState(null)
  const [nextNotice, setNextNotice] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    const fetchNoticeDetail = async () => {
      setLoading(true)
      try {
        const data = await getNoticeDetail(id)
        if (cancelled) return
        setNotice(data.notice)
        setPrevNotice(data.prevNotice)
        setNextNotice(data.nextNotice)
      } catch (error) {
        if (import.meta.env.DEV) console.debug('[NoticeDetail] 공지 조회 실패:', error)
        if (cancelled) return
        setNotice(null)
        setPrevNotice(null)
        setNextNotice(null)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    fetchNoticeDetail()
    return () => { cancelled = true }
  }, [id])

  return (
    <div className='noticeDetail'>
      <HeaderSimple title='공지사항' url='/notice'/>
      {loading ? <ContentNoticeDetailSkeleton /> : <ContentNoticeDetail notice={notice} />}
      <NavigatorNoticeDetail prevNotice={prevNotice} nextNotice={nextNotice} loading={loading} />
    </div>
  )
}
