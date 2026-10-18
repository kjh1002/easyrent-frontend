/**
 * 알림 설정 화면(/alarmSetting)
 * - 알림 항목별 토글(on/off) 설정
 * - 토글 변경 시 토스트 알림 표시
 * - 하단 알림 설정 안내 문구 표시
 *
 * - TODO
 * 1. 알림 설정 조회 API 연동 필요 (현재 더미 데이터 사용)
 * 2. 알림 설정 변경 API 연동 필요 (현재 더미 응답 반환)
 * 3. 설정 변경 API 과도한 호출을 막는 로직 필요 (ex. 디바운싱 or 쓰로틀링)
 *
 * - 필요 api
 * 1. 알림 설정 조회 (getAlarmSettings)
 * 2. 알림 설정 변경 (updateAlarmSetting)
 *
 * - 관련 api 파일
 *  src/js/apis/user/alarm.js
 */
import { useState } from 'react'
import Toast from '../components/_common/ToastSuccess'
import HeaderSimple from '../components/_common/HeaderSimple'
import FooterAlarmSetting from '../components/alarmSetting/FooterAlarmSetting'
import ToggleListAlarmSetting from '../components/alarmSetting/ToggleListAlarmSetting'

import '../styles/alarmSetting/AlarmSetting.css'

export default function AlarmSetting() {
  const [toastTrigger, setToastTrigger] = useState(0)
  const [toastText, setToastText] = useState('')

  const handleToggle = (item, enabled) => {
    const name = item.id === 'notification_marketing' ? '광고성 정보 수신' : item.name
    setToastText(enabled ? `${name}을 받을게요` : `${name}을 해제했어요`)
    setToastTrigger(prev => prev + 1)
  }

  return (
    <div className='alarmSetting'>
      <Toast trigger={toastTrigger} text={toastText} />
      <HeaderSimple title='알림 설정' />
      <div className='alarmSetting-content'>
        <ToggleListAlarmSetting onToggle={handleToggle} />
      </div>
      <FooterAlarmSetting />
    </div>
  )
}
