/* terms api */
import { apiClient } from '../httpClient';

/**
 * 약관 목록 조회 (그룹별)
 */
export const getTerms = async () => {
    const response = await apiClient.get('/api/v1/public/terms');
    return response.data;
};

/**
 * 약관 상세 조회
 * @param {string} code 약관 코드 (SERVICE, PRIVACY, etc.)
 */
export const getTermsDetail = async (code) => {
    const response = await apiClient.get(`/api/v1/public/terms/${code}`);
    return response.data;
};
