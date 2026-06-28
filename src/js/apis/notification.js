/* notification api */
import { apiClient } from '../httpClient';

/**
 * 알림 목록 조회 (페이징)
 * @param {object} params { isRead, page, size }
 */
export const getNotifications = async (params) => {
    const response = await apiClient.get('/api/v1/notifications', { params });
    return response.data;
};

/**
 * 알림 전체 읽음 처리
 */
export const markAllAsRead = async () => {
    const response = await apiClient.patch('/api/v1/notifications/read-all');
    return response.data;
};

/**
 * 알림 개별 읽음 처리
 * @param {string|number} id 알림 ID
 */
export const markAsRead = async (id) => {
    const response = await apiClient.patch(`/api/v1/notifications/${id}/read`);
    return response.data;
};

/**
 * [테스트용] 알림 발송
 * @param {object} params { type, message }
 */
export const sendTestNotification = async (params) => {
    const response = await apiClient.post('/api/v1/notifications/test/send', null, { params });
    return response.data;
};
