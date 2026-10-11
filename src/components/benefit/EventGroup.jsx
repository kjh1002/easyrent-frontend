import { useState, useEffect } from 'react'
import imgChevronRightGray from '@img/home/chevron-right-gray.svg'
import '../../styles/benefit/EventGroup.css'
import { Link } from 'react-router-dom'
import { getEvents } from '../../js/apis/ad/notification'
import { resolveAdIcon } from '../../js/funtions/adIcon'

// 혜택존 이벤트 — 서버(benefit_events) 데이터. 실제 지급되는 혜택만 노출한다 (BenefitEventInitializer).
export default function EventGroup() {
  const [events, setEvents] = useState([])

  useEffect(() => {
    let cancelled = false
    getEvents()
      .then((data) => {
        if (!cancelled) setEvents(Array.isArray(data) ? data : [])
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])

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
