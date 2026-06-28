import React from 'react'

import dotIcon from '@img/benefit/dotIcon.svg'

import '../../styles/alarmSetting/FooterAlarmSetting.css'

export default function FooterAlarmSetting() {
  return (
    <div className='alarmSetting-noticeSection'>
      <p className='alarmSetting-noticeTitle'>알림 설정 안내</p>
      <div className='alarmSetting-noticeList'>
        <div className='alarmSetting-notice'>
          <img className='alarmSetting-noticeIcon' src={dotIcon} alt="" />
          <p className='alarmSetting-noticeText'>결제 관련 알림은 중요한 정보이므로 꺼두지 않는 것을 권장합니다</p>
        </div>
        <div className='alarmSetting-notice'>
          <img className='alarmSetting-noticeIcon' src={dotIcon} alt="" />
          <p className='alarmSetting-noticeText'>알림을 받지 못해 결제가 누락될 수 있습니다</p>
        </div>
      </div>
    </div>
  )
}
