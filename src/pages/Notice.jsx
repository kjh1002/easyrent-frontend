import { useState, useEffect, useRef } from 'react'
import HeaderSimple from '../components/_common/HeaderSimple'
import ContentNotice from '../components/notice/ContentNotice'
import TabNotice from '../components/notice/TabNotice'
import { getNoticeList } from '../js/apis/notice/notice'

import '../styles/notice/Notice.css'

export default function Notice() {
  const [activeTab, setActiveTab] = useState('전체')
  const [keyword, setKeyword] = useState('')
  const [notices, setNotices] = useState([])
  const [animationKey, setAnimationKey] = useState(0)
  const debounceRef = useRef(null)
  const isFirstRender = useRef(true)

  // 탭 변경 시 즉시 검색
  useEffect(() => {
    const fetchNotices = async () => {
      const data = await getNoticeList(activeTab, keyword)
      setNotices(data)
      setAnimationKey(prev => prev + 1)
    }
    fetchNotices()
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
      const data = await getNoticeList(activeTab, keyword)
      setNotices(data)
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
      <ContentNotice notices={notices} animationKey={animationKey} />
    </div>
  )
}
