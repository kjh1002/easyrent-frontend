import '../../styles/_common/Tab.css'

const TABS = [
  { id: 'all', label: '전체' },
  { id: 'earn', label: '적립' },
  { id: 'use', label: '차감' },
]

export default function TabPoint({ activeTab, onTabChange }) {
  return (
    <div className='tab'>
      {TABS.map((tab) => (
        <div
          key={tab.id}
          className={`tab-container ${activeTab === tab.id ? 'active' : ''}`}
          onClick={() => onTabChange(tab.id)}
        >
          <p className={`tab-text ${activeTab === tab.id ? 'active' : ''}`}>
            {tab.label}
          </p>
        </div>
      ))}
    </div>
  )
}
