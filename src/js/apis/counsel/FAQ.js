/* counsel FAQ api - 실제 백엔드 연동 */
import { apiClient } from '../httpClient';

/**
 * FAQ 리스트 조회
 * - 백엔드 API: GET /api/v1/public/faqs
 * - 백엔드는 카테고리별로 그룹핑된 데이터 반환
 * - 프론트엔드는 평면 리스트 필요
 */
export const getFAQList = async () => {
  try {
    const response = await apiClient.get('/api/v1/public/faqs');
    const groups = response.data; // [{ categoryCode, categoryName, items: [{id, title}] }]

    // 그룹핑된 데이터를 평면 리스트로 변환
    const flatList = groups.flatMap(group =>
      group.items.map(item => ({
        id: item.id,
        title: item.title,
        categoryCode: group.categoryCode,
        categoryName: group.categoryName
      }))
    );

    return flatList;
  } catch (error) {
    console.error('FAQ 리스트 조회 실패:', error);
    return [];
  }
};

/**
 * FAQ 상세 조회
 * - 백엔드 API: GET /api/v1/public/faqs/{id}
 */
export const getFAQDetail = async (id) => {
  try {
    const response = await apiClient.get(`/api/v1/public/faqs/${id}`);
    return response.data;
  } catch (error) {
    console.error('FAQ 상세 조회 실패:', error);
    throw error;
  }
};
