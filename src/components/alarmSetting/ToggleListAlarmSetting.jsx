import { useState, useEffect } from 'react'
import { getAlarmSettings, updateAlarmSetting } from '../../js/apis/user/alarm'
import '../../styles/alarmSetting/ToggleListAlarmSetting.css'

export default function ToggleListAlarmSetting({ onToggle }) {
  const [settings, setSettings] = useState([])

  useEffect(() => {
    getAlarmSettings().then(setSettings)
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

  return (
    <div className='alarmSetting-toggleList'>
      {settings.map((group, index) => (
        <div key={group.id}>
          {index > 0 && <div className='toggleList-divider'></div>}
          <div className='toggleList-container'>
            <div className='toggleList-title'>
              <p className='title-text'>{group.title}</p>
              <div className='title-badge' style={group.required ? {} : { display: 'none' }}>
                <p className='badge-text'>필수</p>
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
