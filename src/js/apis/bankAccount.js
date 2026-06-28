/* bank account api */
import { apiClient } from '../httpClient';

/**
 * 계좌 등록
 * @param {object} data { bankCode, bankName, accountNumber, accountHolder, isDefault }
 */
export const registerBankAccount = async (data) => {
    const response = await apiClient.post('/api/v1/users/me/bank-accounts', data);
    return response.data;
};

/**
 * 내 계좌 목록 조회
 */
export const getBankAccounts = async () => {
    const response = await apiClient.get('/api/v1/users/me/bank-accounts');
    return response.data;
};

/**
 * 계좌 수정 (주계좌 설정 등)
 * @param {string|number} id 계좌 ID
 * @param {object} data { isDefault }
 */
export const updateBankAccount = async (id, data) => {
    const response = await apiClient.patch(`/api/v1/users/me/bank-accounts/${id}`, data);
    return response.data;
};

/**
 * 계좌 삭제
 * @param {string|number} id 계좌 ID
 */
export const deleteBankAccount = async (id) => {
    const response = await apiClient.delete(`/api/v1/users/me/bank-accounts/${id}`);
    return response.data;
};
