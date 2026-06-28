/* user withdraw api - 실제 백엔드 연동 */
import { apiClient } from '../httpClient';

/**
 * 회원 탈퇴 API
 * @param {string} reason - 탈퇴 사유
 * @returns {Promise<{ success: boolean, message: string }>}
 */
export const withdrawUser = async (reason) => {
  try {
    const response = await apiClient.post('/api/v1/users/withdrawal', { reason });
    return {
      success: true,
      message: response.data?.message || '회원 탈퇴가 완료되었습니다.',
      deletedAt: response.data?.deletedAt,
      recoverableUntil: response.data?.recoverableUntil,
    };
  } catch (error) {
    console.error('탈퇴 실패:', error);
    throw error;
  }
};

/**
 * 회원탈퇴 검증 (진행 중인 계약/결제/환불 확인)
 * @returns {Promise<{canWithdraw: boolean, blockReasons: string[], warnings: string[]}>}
 */
export const validateWithdrawal = async () => {
  try {
    const response = await apiClient.get('/api/v1/users/withdrawal/validate');
    return response.data;
  } catch (error) {
    console.error('탈퇴 검증 실패:', error);
    throw error;
  }
};
