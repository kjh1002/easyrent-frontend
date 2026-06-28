/**
 * 디바이스 토큰(FCM) 백엔드 등록 API
 *
 * - 로그인된 사용자의 FCM 토큰을 서버에 등록합니다.
 * - 호출 시점: 로그인 성공 후 또는 이미 로그인된 상태로 앱 진입 시(예: App.jsx, Home.jsx 마운트 시)
 *   → registerFCMToken() 한 번 호출하면 됩니다.
 */

import { apiClient } from '../httpClient';
import { getFCMToken } from '../../firebase';

/**
 * 백엔드에 FCM 디바이스 토큰 등록
 * @param {string} deviceToken - FCM getToken()으로 받은 토큰
 * @returns {Promise<{ message?: string }>} 성공 시 백엔드 응답
 */
export async function registerDeviceToken(deviceToken) {
  const response = await apiClient.post('/api/v1/users/me/device-token', {
    deviceToken,
  });
  return response.data;
}

/**
 * FCM 토큰을 발급받아 백엔드에 등록 (권한 요청 + 토큰 발급 + API 호출 한 번에)
 * - 로그인된 상태에서만 호출하세요. (apiClient에 쿠키/Authorization 있음)
 * @returns {Promise<string|null>} 등록된 토큰. 실패 시 null
 */
export async function registerFCMToken() {
  const token = await getFCMToken();
  if (!token) return null;
  try {
    await registerDeviceToken(token);
    return token;
  } catch (e) {
    console.error('[FCM] 디바이스 토큰 등록 실패:', e);
    return null;
  }
}
