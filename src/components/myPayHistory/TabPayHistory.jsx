import '../../styles/_common/Tab.css'

const TABS = [
  { id: 'all', label: '전체' },
  { id: 'complete', label: '결제완료' },
  { id: 'cancelled', label: '결제취소' },
]

export default function TabPayHistory({ activeTab, onTabChange }) {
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
