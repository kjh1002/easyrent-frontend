import { useState, useEffect, useRef } from 'react'
import HeaderSimple from '../components/_common/HeaderSimple'
import ContentNotice from '../components/notice/ContentNotice'
import ContentNoticeSkeleton from '../components/notice/ContentNoticeSkeleton'
import TabNotice from '../components/notice/TabNotice'
import { getNoticeList } from '../js/apis/notice/notice'

import '../styles/notice/Notice.css'

export default function Notice() {
  const [activeTab, setActiveTab] = useState('전체')
  const [keyword, setKeyword] = useState('')
  // null = 불러오는 중, [] = 공지 없음
  const [notices, setNotices] = useState(null)
  const [animationKey, setAnimationKey] = useState(0)
  const debounceRef = useRef(null)
  const isFirstRender = useRef(true)

  // 탭 변경 시 즉시 검색
  useEffect(() => {
    let cancelled = false
    const fetchNotices = async () => {
      setNotices(null)
      let data = []
      try {
        data = await getNoticeList(activeTab, keyword)
      } catch (error) {
        if (import.meta.env.DEV) console.debug('[Notice] 공지 조회 실패:', error)
      }
      if (cancelled) return
      setNotices(Array.isArray(data) ? data : [])
      setAnimationKey(prev => prev + 1)
    }
    fetchNotices()
    return () => { cancelled = true }
  }, [activeTab])

  // 검색어 변경 시 500ms 디바운싱
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }

    if (debounceRef.current) {
      clearTimeout(debounceRef.current)
    }

    debounceRef.current = setTimeout(async () => {
      let data = []
      try {
        data = await getNoticeList(activeTab, keyword)
      } catch (error) {
        if (import.meta.env.DEV) console.debug('[Notice] 공지 검색 실패:', error)
      }
      setNotices(Array.isArray(data) ? data : [])
      setAnimationKey(prev => prev + 1)
    }, 500)

    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current)
      }
    }
  }, [keyword])

  return (
    <div className='notice'>
      <HeaderSimple title='공지사항' url='/'/>
      <TabNotice
        activeTab={activeTab}
        onTabChange={setActiveTab}
        keyword={keyword}
        onKeywordChange={setKeyword}
      />
      {notices === null ? <ContentNoticeSkeleton /> : <ContentNotice notices={notices} animationKey={animationKey} />}
    </div>
  )
}
