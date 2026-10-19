import { useState, useEffect, useCallback } from 'react'
import iconCheckAll from '@img/signUp/iconCheckAll.svg'
import iconCheckAllActive from '@img/signUp/iconCheckAllActive.svg'
import iconCheck from '@img/signUp/iconCheck.svg'
import iconCheckActive from '@img/signUp/iconCheckActive.svg'
import iconArrow from '@img/signUp/iconArrow.svg'
import { getTermsList, getTermsDetail } from '../../js/apis/counsel/policy'
import TermsSkeleton from './TermsSkeleton'
import ErrorState from '../_common/ErrorState'
import '../../styles/auth/Terms.css'

/** API 응답을 평탄 목록으로 변환하고 필수 약관이 상단에 오도록 정렬 */
function flattenTermsList(list) {
  if (!Array.isArray(list)) return []
  const flat = list.flatMap((group) => (group.items || []).map((item) => ({ ...item, category: group.category })))
  // 필수 약관을 상단에 정렬 (그 외 순서는 유지)
  return flat
    .map((item, index) => ({ item, index }))
    .sort((a, b) => (b.item.required ? 1 : 0) - (a.item.required ? 1 : 0) || a.index - b.index)
    .map(({ item }) => item)
}

export default function Terms({ onNext }) {
  const [list, setList] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const [checkedItems, setCheckedItems] = useState({})
  const [expandedCode, setExpandedCode] = useState(null)
  const [contentCache, setContentCache] = useState({})

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(false)
    getTermsList()
      .then((data) => {
        if (!cancelled) setList(flattenTermsList(data))
      })
      .catch(() => {
        if (!cancelled) setError(true)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => { cancelled = true }
  }, [attempt])

  const allCodes = list.map((item) => item.code)
  const isAllChecked = allCodes.length > 0 && allCodes.every((code) => checkedItems[code])
  const requiredItems = list.filter((item) => item.required)
  const isRequiredChecked = requiredItems.length > 0 && requiredItems.every((item) => checkedItems[item.code])

  const handleAllAgree = useCallback(() => {
    if (isAllChecked) {
      setCheckedItems({})
    } else {
      const next = {}
      allCodes.forEach((code) => { next[code] = true })
      setCheckedItems(next)
    }
  }, [isAllChecked, allCodes])

  const handleItemCheck = useCallback((code) => {
    setCheckedItems((prev) => ({ ...prev, [code]: !prev[code] }))
  }, [])

  const handleExpand = useCallback((code) => {
    setExpandedCode((prev) => (prev === code ? null : code))
    if (contentCache[code]) return
    getTermsDetail(code)
      .then((detail) => {
        setContentCache((c) => ({ ...c, [code]: detail.content }))
      })
      .catch(() => {
        setContentCache((c) => ({ ...c, [code]: '(내용을 불러오지 못했습니다.)' }))
      })
  }, [contentCache])

  const handleSubmit = useCallback(() => {
    // 체크 안 함 = false, 체크 = true, 전체동의 = 전부 true. 목록 전체를 각각 agreed로 넘김.
    onNext(list.map((item) => ({ code: item.code, agreed: !!checkedItems[item.code] })))
  }, [onNext, list, checkedItems])

  if (loading) {
    return (
      <div className="signUp-terms">
        <div className="terms-title">
          <p className="title-text">시작을 위해서는<br /><span className="text-highlight">약관 동의</span>가 필요해요</p>
        </div>
        <TermsSkeleton />
      </div>
    )
  }

  if (error) {
    return (
      <div className="signUp-terms">
        <div className="terms-title">
          <p className="title-text">시작을 위해서는<br /><span className="text-highlight">약관 동의</span>가 필요해요</p>
        </div>
        <ErrorState onAction={() => setAttempt((n) => n + 1)} />
      </div>
    )
  }

  return (
    <div className="signUp-terms">
      <div className="terms-title">
        <p className="title-text">시작을 위해서는<br /><span className="text-highlight">약관 동의</span>가 필요해요</p>
      </div>

      <div className="terms-contents">
        <div className={`contents-allAgree ${isAllChecked ? 'active' : ''}`} onClick={handleAllAgree}>
          <div className="allAgree-check">
            <img src={isAllChecked ? iconCheckAllActive : iconCheckAll} alt="전체동의 체크" />
          </div>
          <p className={`allAgree-text ${isAllChecked ? 'active' : ''}`}>전체동의</p>
        </div>

        <div className="contents-list">
          {list.map((item) => (
            <div className={`list-item ${expandedCode === item.code ? 'has-detail' : ''}`} key={item.code}>
              <div className="item-left" onTouchEnd={(e) => { e.preventDefault(); handleItemCheck(item.code); }} onClick={() => handleItemCheck(item.code)}>
                <div className="item-check">
                  <img className="check-image" src={checkedItems[item.code] ? iconCheckActive : iconCheck} alt="체크" />
                </div>
                <p className={`item-text ${checkedItems[item.code] ? 'active' : ''}`}>
                  <span className={`text-highlight ${!item.required ? 'optional' : ''}`}>[{item.required ? '필수' : '선택'}]</span> {item.title}
                </p>
              </div>
              <div
                className={`item-arrow ${expandedCode === item.code ? 'expanded' : ''}`}
                onClick={(e) => { e.stopPropagation(); handleExpand(item.code); }}
                role="button"
                aria-expanded={expandedCode === item.code}
              >
                <img className="arrow-image" src={iconArrow} alt="상세보기" />
              </div>
              {expandedCode === item.code && (
                <div className="item-detail">
                  <div className="item-detail-content">{contentCache[item.code] ?? '로딩 중...'}</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <button
        className={`term-button ${isRequiredChecked ? 'active' : ''}`}
        disabled={!isRequiredChecked}
        onClick={handleSubmit}
      >
        다음
      </button>
    </div>
  )
}
