/**
 * 가스비 예측 API - 백엔드 /api/v1/gasbill 연동
 */
import { apiClient } from '../httpClient'

/**
 * 직전 3개월 가스비 입력 → 다음 달 예측 + 저장
 * @param {object} body { month1, amount1, month2, amount2, month3, amount3 }
 * @returns {Promise<GasBillRecordResponse>}
 */
export const saveGasBillRecord = async (body) => {
  const response = await apiClient.post('/api/v1/gasbill/records', body)
  return response.data
}

/**
 * 가장 최근 record (BannerGasBill / GraphGasBill 용)
 * 없으면 404 → 호출부에서 처리
 */
export const getLatestGasBillRecord = async () => {
  const response = await apiClient.get('/api/v1/gasbill/records/latest')
  return response.data
}

/**
 * 내 기록 목록 (HistoryGasBill 용, 최신순)
 */
export const getGasBillRecords = async () => {
  const response = await apiClient.get('/api/v1/gasbill/records')
  return response.data
}

/**
 * 기록 삭제
 */
export const deleteGasBillRecord = async (id) => {
  const response = await apiClient.delete(`/api/v1/gasbill/records/${id}`)
  return response.data
}
