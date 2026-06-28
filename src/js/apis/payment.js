/* payment api */
import { apiClient } from './httpClient';

/**
 * 결제 준비 (월세 결제 주문 생성)
 * @param {object} data { contractId, amount, pointAmount, couponId, ... }
 */
export const preparePayment = async (data) => {
    const response = await apiClient.post('/api/v1/payments/prepare', data);
    return response.data;
};

/**
 * 결제 성공 콜백 (PG사 결제 완료 후 호출)
 * @param {object} data { paymentId, transactionId, ... }
 */
export const paymentSuccess = async (data) => {
    const response = await apiClient.post('/api/v1/payments/success', data);
    return response.data;
};

/**
 * 결제 실패 콜백
 * @param {object} data { paymentId, errorCode, errorMessage, ... }
 */
export const paymentFail = async (data) => {
    const response = await apiClient.post('/api/v1/payments/fail', data);
    return response.data;
};

/**
 * 결제 내역 조회 (페이징)
 * @param {object} params { startDate, endDate, status, page, size }
 */
export const getPayments = async (params) => {
    const response = await apiClient.get('/api/v1/payments', { params });
    return response.data;
};

/**
 * 결제 상세 조회
 * @param {string|number} id 결제 ID
 */
export const getPaymentDetail = async (id) => {
    const response = await apiClient.get(`/api/v1/payments/${id}`);
    return response.data;
};

/**
 * 영수증 조회
 * @param {string|number} id 결제 ID
 */
export const getReceipt = async (id) => {
    const response = await apiClient.get(`/api/v1/payments/${id}/receipt`);
    return response.data;
};
