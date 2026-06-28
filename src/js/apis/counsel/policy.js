/* 공개 약관 API - 회원가입 약관 목록/상세 (인증 불필요) */
import { apiClient } from '../httpClient';

/**
 * 약관 목록 조회
 * GET /api/v1/public/terms
 * @returns [{ category, items: [{ code, title, required }] }, ...]
 */
export const getTermsList = async () => {
  const response = await apiClient.get('/api/v1/public/terms');
  return response.data; // 백엔드가 이미 그룹화된 데이터 반환
};

/**
 * 약관 상세 조회 (펼치기 시)
 * GET /api/v1/public/terms/{code}
 * @returns { category, code, content, required, title, version }
 */
export const getTermsDetail = async (code) => {
  const response = await apiClient.get(`/api/v1/public/terms/${encodeURIComponent(code)}`);
  return response.data;
};

// 하위 호환: 기존 이름 유지 (다른 파일에서 getPolicyList 등 쓸 수 있음)
export const getPolicyList = getTermsList;
export const getPolicyDetail = getTermsDetail;
