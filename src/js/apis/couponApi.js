/* coupon api */
import { apiClient } from '../httpClient';

/**
 * 쿠폰 목록 조회
 * @param {object} params { status } (ISSUED, USED)
 */
export const getCoupons = async (params) => {
    const response = await apiClient.get('/api/v1/coupons', { params });
    return response.data;
};

/**
 * 쿠폰 상세 조회
 * @param {string|number} id 쿠폰 ID (UserCoupon ID)
 */
export const getCouponDetail = async (id) => {
    const response = await apiClient.get(`/api/v1/coupons/${id}`);
    return response.data;
};

/**
 * 쿠폰 검증 (결제 전 유효성 확인)
 * @param {object} data { couponId, amount }
 */
export const validateCoupon = async (data) => {
    const response = await apiClient.post('/api/v1/coupons/validate', data);
    return response.data;
};

/**
 * 쿠폰 사용 (결제 시)
 * @param {object} data { couponId, paymentId }
 */
export const useCoupon = async (data) => {
    const response = await apiClient.post('/api/v1/coupons/use', data);
    return response.data;
};
