import iconSearch from '@img/pay/iconSearch.svg'

import '../../styles/notice/TabNotice.css'

const TABS = ['전체', '이벤트', '운영']

export default function TabNotice({ activeTab, onTabChange, keyword, onKeywordChange }) {
  return (
    <div className='tab-notice'>
      <div className='notice-categoryList'>
        {TABS.map(tab => (
          <div
            key={tab}
            className={`categoryList-category ${activeTab === tab ? 'active' : ''}`}
            onClick={() => onTabChange(tab)}
          >
            <p className='category-text'>{tab}</p>
          </div>
        ))}
      </div>
      <div className='notice-search'>
        <img className='search-icon' src={iconSearch} alt="" />
        <input
          className='search-input'
          type="text"
          placeholder='공지사항 검색'
          value={keyword}
          onChange={(e) => onKeywordChange(e.target.value)}
        />
      </div>
    </div>
  )
}
