import '../../styles/_common/Tab.css'

const TABS = [
  { id: 'house', label: '집' },
  { id: 'store', label: '회사' },
  { id: 'etc', label: '기타' },
]

export default function TabPay({ activeTab, onTabChange }) {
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
