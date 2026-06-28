/* faq api */
import { apiClient } from '../httpClient';

/**
 * FAQ 목록 조회 (그룹별)
 */
export const getFaqs = async () => {
    const response = await apiClient.get('/api/v1/public/faqs');
    return response.data;
};

/**
 * FAQ 상세 조회
 * @param {string|number} id FAQ ID
 */
export const getFaqDetail = async (id) => {
    const response = await apiClient.get(`/api/v1/public/faqs/${id}`);
    return response.data;
};
