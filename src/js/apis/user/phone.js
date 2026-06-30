/* phone verification api - 서버에는 항상 하이픈 제거한 번호 전송 */
import { apiClient } from '../httpClient';

/** 하이픈 제거한 숫자만 반환 */
const toDigits = (phone) => (phone || '').replace(/\D/g, '');

/**
 * 인증 문자 발송
 * - 헤더: JWT (apiClient 인터셉터에서 자동 추가)
 * - body: { phone: "01012345678" }
 * - 응답: { message, expiresIn }
 */
export const sendVerificationCode = async (phoneNumber, purpose) => {
  const phone = toDigits(phoneNumber);
  const body = purpose ? { phone, purpose } : { phone };
  const response = await apiClient.post('/api/v1/auth/sms/send', body);
  return response.data;
};

/**
 * 인증 문자 재전송 (동일 send 엔드포인트 사용)
 */
export const resendVerificationCode = async (phoneNumber, purpose) => {
  return sendVerificationCode(phoneNumber, purpose);
};

/**
 * 인증 번호 확인
 * - body: { phone: "01012345678", code: "780010" }
 * - 응답: { verified, verifyToken, expiresIn }
 */
export const verifyCode = async (phoneNumber, code) => {
  const phone = toDigits(phoneNumber);
  const response = await apiClient.post('/api/v1/auth/sms/verify', { phone, code });
  return response.data;
};
