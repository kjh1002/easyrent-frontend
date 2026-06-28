/**
 * 월세 로또 API - 백엔드 /api/v1/lotto 연동
 */
import { apiClient } from '../httpClient'

/**
 * 새 회차 생성 (서버에서 5줄 랜덤 생성하여 저장 후 반환)
 * @returns {Promise<{ id, generatedAt, lines: Array<{ id, lineIndex, numbers, bonus, liked }> }>}
 */
export const createRound = async () => {
  const response = await apiClient.post('/api/v1/lotto/rounds')
  return response.data
}

/**
 * 날짜별 내 회차 조회 (records 화면)
 * @param {string} date - 'YYYY-MM-DD'
 * @returns {Promise<Array<RoundResponse>>}
 */
export const getRoundsByDate = async (date) => {
  const response = await apiClient.get('/api/v1/lotto/rounds', { params: { date } })
  return response.data
}

/**
 * 저장된(liked=true) 줄을 회차별로 묶어 최신순 조회 (saved 화면)
 * @returns {Promise<Array<RoundResponse>>}
 */
export const getSavedRounds = async () => {
  const response = await apiClient.get('/api/v1/lotto/saved')
  return response.data
}

/**
 * 줄 저장 토글 (단건)
 * @param {number} lineId
 * @param {boolean} liked
 */
export const toggleLineLike = async (lineId, liked) => {
  const response = await apiClient.patch(`/api/v1/lotto/lines/${lineId}/like`, { liked })
  return response.data
}

/**
 * 줄 저장 토글 (배치)
 * @param {Array<{ lineId: number, liked: boolean }>} updates
 */
export const toggleLineLikeBatch = async (updates) => {
  const response = await apiClient.patch('/api/v1/lotto/lines/like', { updates })
  return response.data
}

/**
 * 날짜별 생성 횟수 요약 (이전 추천 기록 카드용)
 * @returns {Promise<Array<{ date: string, count: number }>>}
 */
export const getDateSummaries = async () => {
  const response = await apiClient.get('/api/v1/lotto/dates')
  return response.data
}
