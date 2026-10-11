import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

import '../styles/alarm/Alarm.css'
import HeaderSimpleAlarm from '../components/alarm/HeaderSimpleAlarm'
import AlarmListSkeleton from '../components/alarm/AlarmListSkeleton'
import { getAlarms, readAlarm } from '../js/apis/user/alarm'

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
      // 7일 이내 알림만 표시
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
      const filtered = data.filter(n => {
        // time 필드가 "X일 전" 형식이므로 rawDate로 필터링
        if (n.rawDate) {
          return new Date(n.rawDate) >= sevenDaysAgo;
        }
        // rawDate 없으면 "X월 X일" 형식은 7일 넘은 것 → 제외
        if (n.time && /\d+월/.test(n.time)) return false;
        return true; // "방금 전", "X분 전", "X시간 전", "X일 전" → 포함
      });
      setNotifications(filtered);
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
    const unreadIds = (notifications ?? [])
      .filter((notification) => notification.unread)
      .map((notification) => notification.id);

    await Promise.all(unreadIds.map((id) => readAlarm(id)));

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
