/* user info api */
import { apiClient } from '../httpClient';
import { formatBirthToKorean } from '../../funtions/data/formatBirth';

/**
 * 현재 로그인한 사용자 전체 정보 조회 (/api/v1/users/me)
 * - JWT는 HttpOnly 쿠키에 있으므로 withCredentials 필요
 */
export const getMyProfile = async () => {
  const response = await apiClient.get('/api/v1/users/me');
  return response.data;
};

/**
 * 마이페이지 상단에 표시할 간단한 유저 정보 (이름/이메일)
 * - 내부적으로 /api/v1/users/me를 사용
 */
export const getUserInfo = async () => {
  const user = await getMyProfile();
  return {
    name: user.name,
    email: user.email,
  };
};

/**
 * 마이 상세 화면에 사용할 유저 상세 정보
 * - 소셜 타입, 이름, 이메일, 휴대폰, 생년월일
 */
export const getUserDetail = async () => {
  const user = await getMyProfile();

  return {
    socialType: user.provider ? user.provider.toLowerCase() : null, // 'KAKAO' | 'NAVER' -> 'kakao' | 'naver'
    name: user.name,
    email: user.email,
    phone: user.phone,
    birthDate: formatBirthToKorean(user.birth), // 백엔드 LocalDate → 'yyyy-MM-dd' → 'yyyy년 MM월 dd일'
  };
};

// 통장 표시 이름 조회 (사용자가 설정한 경우에만 값 반환, 없으면 null)
export const getDisplayName = async () => {
  const user = await getMyProfile();
  return { displayName: user.displayName || null };
};

// 유저 정보 수정 (통합)
const updateUserInfo = async (data) => {
  const response = await apiClient.patch('/api/v1/users/me', data);
  return response.data;
};

// 유저 이름 수정 (통장 표시 이름 포함)
export const updateUserName = async (name, displayName = null) => {
  const data = { name };
  if (displayName) {
    data.displayName = displayName;
  }
  return await updateUserInfo(data);
};

// 유저 이메일 수정
export const updateUserEmail = async (email) => {
  return await updateUserInfo({ email });
};

// 유저 생년월일 수정
export const updateUserBirthDate = async (birthDate) => {
  return await updateUserInfo({ birth: birthDate }); // 백엔드는 'birth' 필드 사용
};

// 유저 핸드폰 번호 수정
// 번호 변경은 SMS 인증 결과(verifyToken)가 필수 — 서버가 토큰의 번호와 일치하는지 확인한다.
export const updateUserPhone = async (phone, verifyToken) => {
  return await updateUserInfo({ phone: phone.replace(/[^\d]/g, ''), verifyToken });
};
