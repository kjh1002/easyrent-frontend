import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

import '../styles/alarm/Alarm.css'
import HeaderSimpleAlarm from '../components/alarm/HeaderSimpleAlarm'
import AlarmListSkeleton from '../components/alarm/AlarmListSkeleton'
import { getAlarms, readAlarm, readAllAlarms } from '../js/apis/user/alarm'

export default function Alarm() {
  // null = 불러오는 중, [] = 알림 없음
  const [notifications, setNotifications] = useState(null);

  useEffect(() => {
    let cancelled = false
    const fetchAlarms = async () => {
      let data = []
      try {
        data = await getAlarms();
      } catch (error) {
        if (import.meta.env.DEV) console.debug('[Alarm] 알림 조회 실패:', error)
      }
      if (cancelled) return
      setNotifications(data);
    };
    fetchAlarms();
    return () => { cancelled = true }
  }, []);

  const handleAlarmClick = async (alarmId) => {
    await readAlarm(alarmId);
    setNotifications((prev) =>
      prev.map((notification) =>
        notification.id === alarmId
          ? { ...notification, unread: false }
          : notification
      )
    );
  };

  const handleReadAll = async () => {
    try {
      await readAllAlarms();
    } catch (error) {
      if (import.meta.env.DEV) console.debug('[Alarm] 전체 읽음 처리 실패:', error)
      return
    }

    setNotifications((prev) =>
      prev.map((notification) => ({ ...notification, unread: false }))
    );
  };

  return (
    <div className='alarm'>
      <HeaderSimpleAlarm notifications={notifications ?? []} onReadAll={handleReadAll} />

      {notifications === null ? <AlarmListSkeleton /> : (
      <div className='alarm-list'>
        {notifications.map((notification) => {
          return (
            <Link
              key={notification.id}
              to={notification.linkUrl}
              className={`alarm-item ${notification.unread ? 'unread' : 'read'}`}
              onClick={() => handleAlarmClick(notification.id)}
            >
              <div className={`alarm-itemIcon`}>
                <img className='icon-image' src={notification.iconUrl} alt={notification.type} />
              </div>
              <div className='alarm-content'>
                <div className='alarm-itemHeader'>
                  <span className='alarm-itemLabel'>{notification.label}</span>
                  <span className='alarm-itemTime'>{notification.time}</span>
                </div>
                <p className='alarm-itemMessage'>{notification.message}</p>
              </div>
            </Link>
          )
        })}
      </div>
      )}
      <div className='alarm-footer'>
        <p className='footer-text'>7일 전 알림까지 확인할 수 있어요</p>
      </div>
    </div>
  )
}
