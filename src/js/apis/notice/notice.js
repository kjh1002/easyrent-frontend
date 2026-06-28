/**
 * 공지사항 API - 백엔드 /api/v1/public/notices 연동
 */
import { apiClient } from '../httpClient';

/** 탭 → 백엔드 category 파라미터 (전체=미전송, 이벤트=EVENT, 운영=OPERATION) */
const tabToCategory = (tab) => {
  if (tab === '이벤트') return 'EVENT'
  if (tab === '운영') return 'OPERATION'
  return null
}

/**
 * 공지사항 목록 조회
 * @param {string} tab - '전체' | '이벤트' | '운영'
 * @param {string} keyword - 검색어
 * @returns {Promise<Array<{ id, title, date, isNew }>>}
 */
export const getNoticeList = async (tab = '전체', keyword = '') => {
  const category = tabToCategory(tab)
  const params = {}
  if (category) params.category = category
  if (keyword?.trim()) params.keyword = keyword.trim()

  const response = await apiClient.get('/api/v1/public/notices', { params })
  const list = response.data || []
  return list.map((item) => ({
    id: item.id,
    title: item.title,
    date: item.dateDisplay ?? item.date,
    isNew: item.isNew ?? false,
  }))
}

/**
 * 공지사항 상세 조회
 * @param {string|number} id - 공지 ID
 * @param {string} [category] - 목록과 동일한 필터 시 이전/다음 순서 맞춤 (전체/이벤트/운영)
 * @param {string} [keyword] - 검색어
 * @returns {Promise<{ notice, prevNotice, nextNotice }>}
 */
export const getNoticeDetail = async (id, category = null, keyword = '') => {
  const params = {}
  if (category) {
    const cat = tabToCategory(category)
    if (cat) params.category = cat
  }
  if (keyword?.trim()) params.keyword = keyword.trim()

  const response = await apiClient.get(`/api/v1/public/notices/${id}`, { params })
  const data = response.data

  return {
    notice: data
      ? {
          id: data.id,
          title: data.title,
          content: data.content,
          date: data.dateDisplay ?? data.date,
          isNew: data.isNew ?? false,
        }
      : null,
    prevNotice: data?.previousNotice ?? null,
    nextNotice: data?.nextNotice ?? null,
  }
}
