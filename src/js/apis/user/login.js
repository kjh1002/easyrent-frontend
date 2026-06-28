/* user login api - OAuth 소셜 로그인 */
import { apiClient } from '../httpClient';

/**
 * OAuth 인증 URL 조회 후 해당 URL로 리다이렉트
 * - 카카오/네이버 로그인 페이지로 이동
 * - 로그인 완료 후 백엔드 콜백 -> JWT 쿠키 설정 -> 프론트(/)로 리다이렉트
 */
export const loginWithKakao = async () => {
  const { authorizeUrl } = await getOAuthAuthorizeUrl('kakao');
  window.location.href = authorizeUrl;
};

export const loginWithNaver = async () => {
  const { authorizeUrl } = await getOAuthAuthorizeUrl('naver');
  window.location.href = authorizeUrl;
};

/**
 * 백엔드에서 OAuth 인증 URL 조회
 * @param {string} provider - 'kakao' | 'naver'
 * @returns {Promise<{ authorizeUrl: string }>}
 */
export const getOAuthAuthorizeUrl = async (provider) => {
  const response = await apiClient.get(`/api/v1/auth/oauth/authorize-url/${provider}`);
  return response.data;
};
