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

  const enabledById = Object.fromEntries(
    (settings ?? []).flatMap(group => group.items.map(i => [i.id, i.enabled]))
  )
  // 광고성 동의(requires 대상)가 꺼져 있으면 하위 항목은 잠김
  const isLocked = (item) => item.requires && !enabledById[item.requires]

  const handleToggle = (item) => {
    if (isLocked(item)) return
    const newEnabled = !item.enabled
    // 동의를 끄면 하위 항목도 함께 꺼서 광고가 나가지 않게 한다
    const changes = { [item.id]: newEnabled }
    if (!newEnabled) {
      settings.forEach(group => group.items.forEach(i => {
        if (i.requires === item.id && i.enabled) changes[i.id] = false
      }))
    }
    updateAlarmSetting(changes)
    setSettings(prev =>
      prev.map(group => ({
        ...group,
        items: group.items.map(i =>
          i.id in changes ? { ...i, enabled: changes[i.id] } : i
        )
      }))
    )
    onToggle?.(item, newEnabled)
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
                    className={`toggle-button${item.enabled ? '' : ' off'}${isLocked(item) ? ' locked' : ''}`}
                    aria-disabled={isLocked(item) || undefined}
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
