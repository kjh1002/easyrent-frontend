/* auth api */
import { apiClient } from './httpClient';

/**
 * 로그인 (일반 이메일 로그인 - 현재 기획에는 없으나 백엔드에 존재)
 * @param {object} data { email, password }
 */
export const login = async (data) => {
    const response = await apiClient.post('/api/v1/auth/login', data);
    return response.data;
};

/**
 * 토큰 갱신
 * @param {string} refreshToken
 */
export const refresh = async (refreshToken) => {
    const response = await apiClient.post('/api/v1/auth/refresh', { refreshToken });
    return response.data;
};

/**
 * 로그아웃
 */
export const logout = async () => {
    const response = await apiClient.post('/api/v1/auth/logout');
    return response.data;
};

/**
 * Access Token 유효 여부 검증 (PrivateRoute 등에서 로그인 여부 확인용)
 * 200이면 { valid: true }, 만료/무효면 401 throw
 */
export const verifyToken = async () => {
    const response = await apiClient.get('/api/v1/auth/verify');
    return response.data;
};

/**
 * 계정 찾기 (이메일, 휴대폰 등)
 * @param {object} data { email, name, phone }
 */
export const findAccount = async (data) => {
    const response = await apiClient.post('/api/v1/auth/find-account', data);
    return response.data;
};

/**
 * [개발용] 테스트 토큰 발급
 */
export const getDevToken = async () => {
    const response = await apiClient.get('/api/v1/auth/dev-token');
    return response.data;
};

/**
 * 회원탈퇴 검증 (진행 중인 계약/결제/환불 확인)
 * @returns {Promise<{canWithdraw: boolean, blockReasons: string[], warnings: string[]}>}
 */
export const validateWithdrawal = async () => {
    const response = await apiClient.get('/api/v1/users/withdrawal/validate');
    return response.data;
};

/**
 * 회원탈퇴
 * @param {string} reason - 탈퇴 사유
 * @returns {Promise<{message: string, deletedAt: string, recoverableUntil: string}>}
 */
export const withdraw = async (reason) => {
    const response = await apiClient.post('/api/v1/users/withdrawal', { reason });
    return response.data;
};

/**
 * 계정 복구 (탈퇴 후 30일 이내, SMS 인증 필수)
 * @param {object} data - { phone: string, verifyToken: string }
 * @returns {Promise<{message: string, user: object}>}
 */
export const restoreAccount = async (data) => {
    const response = await apiClient.post('/api/v1/users/restore', data);
    return response.data;
};

