/* user api */
import { apiClient } from '../httpClient';

/**
 * 내 정보 조회
 */
export const getMe = async () => {
    const response = await apiClient.get('/api/v1/users/me');
    return response.data;
};

/**
 * 내 정보 수정
 * @param {object} data { name, birth, phone, ... }
 */
export const updateMe = async (data) => {
    const response = await apiClient.patch('/api/v1/users/me', data);
    return response.data;
};

/**
 * 알림 설정 조회
 */
export const getNotificationSettings = async () => {
    const response = await apiClient.get('/api/v1/users/me/notification-settings');
    return response.data;
};

/**
 * 알림 설정 수정
 * @param {object} data { paymentNotify, marketingNotify, etc... }
 */
export const updateNotificationSettings = async (data) => {
    const response = await apiClient.patch('/api/v1/users/me/notification-settings', data);
    return response.data;
};

/**
 * 회원 탈퇴 가능 여부 확인 (진행 중인 계약/미납 등 체크)
 */
export const validateWithdrawal = async () => {
    const response = await apiClient.get('/api/v1/users/withdrawal/validate');
    return response.data;
};

/**
 * 회원 탈퇴
 * @param {object} data { reason, feedback }
 */
export const withdraw = async (data) => {
    const response = await apiClient.post('/api/v1/users/withdrawal', data);
    return response.data;
};

/**
 * 회원 복구 (탈퇴 후 30일 이내)
 * @param {object} data { email }
 */
export const restore = async (data) => {
    const response = await apiClient.post('/api/v1/users/restore', data);
    return response.data;
};

/**
 * 내 추천인 코드 조회
 */
export const getReferral = async () => {
    const response = await apiClient.get('/api/v1/users/me/referral');
    return response.data;
};
