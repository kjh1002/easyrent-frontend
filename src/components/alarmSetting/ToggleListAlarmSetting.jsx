import { useState, useEffect } from 'react'
import { getAlarmSettings, updateAlarmSetting } from '../../js/apis/user/alarm'
import ToggleListAlarmSettingSkeleton from './ToggleListAlarmSettingSkeleton'
import '../../styles/alarmSetting/ToggleListAlarmSetting.css'

export default function ToggleListAlarmSetting({ onToggle }) {
  // null = 불러오는 중 (getAlarmSettings 는 실패 시 기본값을 반환하므로 보통 비지 않음)
  const [settings, setSettings] = useState(null)

  useEffect(() => {
    let cancelled = false
    getAlarmSettings()
      .then((data) => { if (!cancelled) setSettings(data ?? []) })
      .catch((error) => {
        if (import.meta.env.DEV) console.debug('[ToggleListAlarmSetting] 알림 설정 조회 실패:', error)
        if (!cancelled) setSettings([])
      })
    return () => { cancelled = true }
  }, [])

  const handleToggle = (item) => {
    const newEnabled = !item.enabled
    updateAlarmSetting(item.id, newEnabled)
    setSettings(prev =>
      prev.map(group => ({
        ...group,
        items: group.items.map(i =>
          i.id === item.id ? { ...i, enabled: newEnabled } : i
        )
      }))
    )
    onToggle?.(item.name, newEnabled)
  }

  if (settings === null) return <ToggleListAlarmSettingSkeleton />

  return (
    <div className='alarmSetting-toggleList'>
      {settings.map((group, index) => (
        <div key={group.id}>
          {index > 0 && <div className='toggleList-divider'></div>}
          <div className='toggleList-container'>
            <div className='toggleList-title'>
              <p className='title-text'>{group.title}</p>
              <div className='title-badge' style={group.required ? {} : { display: 'none' }}>
                <p className='badge-text'>권장</p>
              </div>
            </div>
            <p className='toggleList-description'>{group.description}</p>
            <div className='toggleList-toggle'>
              {group.items.map(item => (
                <div className='toggle-container' key={item.id}>
                  <div className='container-text'>
                    <p className='text-name'>{item.name}</p>
                    <p className='text-description'>{item.description}</p>
                  </div>
                  <div
                    className={`toggle-button${item.enabled ? '' : ' off'}`}
                    onClick={() => handleToggle(item)}
                  >
                    <div className='button-circle'></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
