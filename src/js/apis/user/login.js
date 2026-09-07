/* user login api - OAuth 소셜 로그인 */
import { apiClient } from '../httpClient';

/**
 * 소셜 인증 URL에 '재인증 강제' 파라미터를 붙인다.
 * - 카카오/네이버에 이미 로그인된 세션(SSO)이 있어도 매번 로그인 화면을 띄운다.
 * - 이걸 안 하면: 다른 서비스에서 소셜 로그인한 브라우저로 이 앱을 열었을 때
 *   클릭 없이 그 소셜 계정으로 자동 로그인돼, 남의(또는 의도치 않은) 계정으로 접속되는 것처럼 보인다.
 * - 카카오는 prompt=login, 네이버는 auth_type=reauthenticate 가 재인증 파라미터다.
 */
const withForcedReauth = (authorizeUrl, provider) => {
  try {
    const url = new URL(authorizeUrl);
    if (provider === 'kakao') {
      url.searchParams.set('prompt', 'login');
    } else if (provider === 'naver') {
      url.searchParams.set('auth_type', 'reauthenticate');
    }
    return url.toString();
  } catch {
    // URL 파싱 실패 시 원본 그대로 사용(로그인 자체는 막지 않는다)
    return authorizeUrl;
  }
};

/**
 * OAuth 인증 URL 조회 후 해당 URL로 리다이렉트
 * - 카카오/네이버 로그인 페이지로 이동
 * - 로그인 완료 후 백엔드 콜백 -> JWT 쿠키 설정 -> 프론트(/)로 리다이렉트
 */
export const loginWithKakao = async () => {
  const { authorizeUrl } = await getOAuthAuthorizeUrl('kakao');
  window.location.href = withForcedReauth(authorizeUrl, 'kakao');
};

export const loginWithNaver = async () => {
  const { authorizeUrl } = await getOAuthAuthorizeUrl('naver');
  window.location.href = withForcedReauth(authorizeUrl, 'naver');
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
