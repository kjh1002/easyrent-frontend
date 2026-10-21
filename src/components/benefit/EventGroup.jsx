import { useState, useEffect } from 'react'
import imgChevronRightGray from '@img/home/chevron-right-gray.svg'
import '../../styles/benefit/EventGroup.css'
import { Link } from 'react-router-dom'
import { getEvents } from '../../js/apis/ad/notification'
import { resolveAdIcon } from '../../js/funtions/adIcon'
import EventGroupSkeleton from './EventGroupSkeleton'

// 혜택존 이벤트 — 서버(benefit_events) 데이터. 실제 지급되는 혜택만 노출한다 (BenefitEventInitializer).
export default function EventGroup() {
  const [events, setEvents] = useState(null)

  useEffect(() => {
    let cancelled = false
    const fetchEvents = async () => {
      try {
        const data = await getEvents()
        if (!cancelled) setEvents(Array.isArray(data) ? data : [])
      } catch (error) {
        if (import.meta.env.DEV) console.debug('[EventGroup] 이벤트 조회 실패:', error)
        if (!cancelled) setEvents([])
      }
    }
    fetchEvents()
    return () => { cancelled = true }
  }, [])

  if (events === null) return <EventGroupSkeleton />
  // [혜택 종료 2026-10] 진행 이벤트가 없으면 빈 영역을 남기지 않는다
  if (events.length === 0) return null

  return (
    <div className='benefit-eventGroup'>
      {events.map((event) => (
        <Link key={event.id} className='eventGroup-item' to={event.link || '#'}>
          <div className='item-content'>
            <img className='item-icon' src={resolveAdIcon(event.iconUrl)} />
            <div className='item-text'>
              <div className='text-titleRow'>
                <p className='titleRow-title'>{event.title}</p>
                <div className='titleRow-badge'>
                  <span className='badge-text'>{event.badge}</span>
                </div>
              </div>
              <p className='text-description'>{event.description}</p>
            </div>
          </div>
          <button className='item-button'>
            <img className='button-icon' src={imgChevronRightGray} />
          </button>
        </Link>
      ))}
    </div>
  )
}
