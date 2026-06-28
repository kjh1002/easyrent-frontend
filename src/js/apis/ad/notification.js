/* home notification & benefits api - 실제 백엔드 연동 */
import { apiClient } from '../httpClient';

/**
 * 홈 공지 조회
 * - 백엔드 API: GET /api/v1/public/home/notifications
 */
export const getNotifications = async () => {
  try {
    const response = await apiClient.get('/api/v1/public/home/notifications');
    return response.data;
  } catch (error) {
    console.error('공지 조회 실패:', error);
    return []; // 실패 시 빈 배열 반환
  }
};

/**
 * 홈 혜택 조회
 * - 백엔드 API: GET /api/v1/public/home/benefits
 */
export const getBenefits = async () => {
  try {
    const response = await apiClient.get('/api/v1/public/home/benefits');
    return response.data;
  } catch (error) {
    console.error('혜택 조회 실패:', error);
    return []; // 실패 시 빈 배열 반환
  }
};

/**
 * 이벤트 조회
 * - 백엔드 API: GET /api/v1/public/benefit/events
 */
export const getEvents = async () => {
  try {
    const response = await apiClient.get('/api/v1/public/benefit/events');
    return response.data;
  } catch (error) {
    console.error('이벤트 조회 실패:', error);
    return []; // 실패 시 빈 배열 반환
  }
};
