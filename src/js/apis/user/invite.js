/* user invite api - 실제 백엔드 연동 */
import { apiClient } from '../httpClient';

/**
 * 초대 정보 조회 (추천인 코드)
 * - 백엔드 API: GET /api/v1/users/me/referral
 */
export const getInvite = async () => {
  const response = await apiClient.get('/api/v1/users/me/referral');

  // 백엔드 응답 형식에 맞게 변환
  const referralData = response.data;

  return {
    code: referralData.referralCode || '',
    link: referralData.referralLink || '',
    totalInvited: referralData.referredCount || 0,
    earnedPoints: referralData.earnedPoints || 0,
  };
};

/**
 * 추천인 코드 유효성 검사
 * - 백엔드 API: GET /api/v1/users/referral/{code}/exists
 * - 반환: { valid, applicableForCurrentUser?, reason? }
 *   - valid: 코드 자체 유효 (owner 활성)
 *   - applicableForCurrentUser: 현재 사용자에게 적용 가능 여부 (재가입자/본인 코드 등 false)
 *   - reason: 적용 불가 시 사용자 노출용 사유
 */
export const checkReferralCode = async (code) => {
  const response = await apiClient.get(`/api/v1/users/referral/${encodeURIComponent(code)}/exists`);
  return response.data || { valid: false };
};
