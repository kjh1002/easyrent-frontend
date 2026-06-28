/**
 * 돈 계산기 API - 백엔드 /api/v1/moneycalc 연동
 */
import { apiClient } from '../httpClient'

/**
 * 월별 계산 저장 (upsert) + 리포트 반환
 * @param {object} body
 * @returns {Promise<MoneyCalcReportResponse>}
 */
export const saveRecord = async (body) => {
  const response = await apiClient.post('/api/v1/moneycalc/records', body)
  return response.data
}

/**
 * 내 월별 기록 목록 (최신 월 우선)
 * @returns {Promise<Array<MoneyCalcRecordSummary>>}
 */
export const getRecords = async () => {
  const response = await apiClient.get('/api/v1/moneycalc/records')
  return response.data
}

/**
 * 특정 월 상세 (전체 입력 + 리포트)
 * @param {string} yearMonth - 'YYYY-MM'
 * @returns {Promise<MoneyCalcReportResponse>}
 */
export const getRecord = async (yearMonth) => {
  const response = await apiClient.get(`/api/v1/moneycalc/records/${yearMonth}`)
  return response.data
}

/**
 * 특정 월 기록 삭제
 * @param {string} yearMonth - 'YYYY-MM'
 */
export const deleteRecord = async (yearMonth) => {
  const response = await apiClient.delete(`/api/v1/moneycalc/records/${yearMonth}`)
  return response.data
}

/**
 * 월세/관리비 불러오기 후보 (ACTIVE 계약에서)
 * @param {'rent'|'maintenance'} type
 * @returns {Promise<Array<{ contractId: number, type: 'house'|'building', label: string, amount: number }>>}
 */
export const getLoadCandidates = async (type) => {
  const response = await apiClient.get('/api/v1/moneycalc/load-candidates', { params: { type } })
  return response.data
}

/**
 * 적금 상품 추천 목록 (금융감독원 OpenAPI 기반)
 * @param {{ term?: number, sort?: 'baseRate'|'maxRate', limit?: number }} params
 * @returns {Promise<Array<{ id, bank, name, baseRate, maxRate, term, tags: string[] }>>}
 */
export const getSavingsProducts = async ({ term, sort, limit } = {}) => {
  const params = {}
  if (term) params.term = term
  if (sort) params.sort = sort
  if (limit) params.limit = limit
  const response = await apiClient.get('/api/v1/moneycalc/savings', { params })
  return response.data
}
