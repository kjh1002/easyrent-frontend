/* user signup api - JWT 헤더에 자동 포함(apiClient), body에 verifyToken·약관 동의 포함 */
import { apiClient } from '../httpClient';

/**
 * 회원가입 완료 (소셜 로그인 후 추가 정보 + 약관 동의)
 * - terms: { [code]: boolean } (공개 약관 목록 API의 code 기준)
 * - body.termsAgreements: [{ code, agreed }]
 */
export const signUp = async (signUpData) => {
  const phone = signUpData.phone || {};
  const etc = signUpData.etc || {};
  const terms = signUpData.terms || [];

  const termsAgreements = Array.isArray(terms)
    ? terms.map((t) => ({ code: t.code, agreed: Boolean(t.agreed) }))
    : Object.entries(terms).map(([code, agreed]) => ({ code, agreed: Boolean(agreed) }));

  const body = {
    email: etc.email ?? '',
    name: etc.name || '',
    phone: phone.phoneNumber || '',
    birth: etc.birthDate || '',
    verifyToken: phone.verifyToken || '',
    referralCode: etc.code && String(etc.code).trim() ? String(etc.code).trim() : '',
    termsAgreements
  };

  const response = await apiClient.post('/api/v1/auth/signup', body);
  return response.data;
};
