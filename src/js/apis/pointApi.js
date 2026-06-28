/* point api */
import { apiClient } from '../httpClient';

/**
 * 포인트 내역 조회 (페이징)
 * @param {object} params { page, size }
 */
export const getPointHistory = async (params) => {
    const response = await apiClient.get('/api/v1/points', { params });
    return response.data;
};

/**
 * 포인트 사용 (결제 시)
 * @param {object} data { amount, paymentId }
 */
export const usePoints = async (data) => {
    const response = await apiClient.post('/api/v1/points/use', data);
    return response.data;
};
