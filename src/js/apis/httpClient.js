import axios from 'axios';

// 공통 API Base URL
// - dev: VITE_API_BASE_URL가 없으면 Vite 프록시 사용 (상대 경로)
// - prod: 기본값으로 https://api.easyrent.example.com 사용
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || (import.meta.env.DEV ? '' : 'https://api.easyrent.example.com');

// 인증 모드: 'cookie' | 'header'
// - cookie : HttpOnly 쿠키 기반 (prod, 실제 소셜 로그인 플로우)
// - header : Authorization 헤더 기반 (로컬 개발 전용, 토큰을 JS에서 들고 다니는 모드)
//
// ⚠️ header 모드는 반드시 로컬(localhost) 개발에서만 허용한다.
// 빌드에 VITE_ACCESS_TOKEN 이 실려 배포되면, 그 토큰 계정으로 '로그인 없이' 자동 인증돼
// 남의 계정으로 접속된 것처럼 보이는 사고가 난다(과거 관측된 증상의 원인 경로).
// 따라서 호스팅 환경에서는 env 값과 무관하게 항상 cookie 모드로 강제한다.
const isLocalhost =
  typeof window !== 'undefined' &&
  /^(localhost|127\.0\.0\.1|\[::1\])$/.test(window.location.hostname);
const AUTH_MODE =
  import.meta.env.DEV && isLocalhost && import.meta.env.VITE_AUTH_MODE === 'header' ? 'header' : 'cookie';

// 공통 axios 인스턴스
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: AUTH_MODE === 'cookie',
});

// header 모드에서 사용할 액세스 토큰 (메모리 보관)
// .env의 VITE_ACCESS_TOKEN은 오직 로컬 header 모드에서만 로드한다.
// 호스팅 환경(cookie 모드)에서는 빌드에 값이 섞여 있어도 절대 사용하지 않는다.
let accessToken = import.meta.env.DEV && AUTH_MODE === 'header'
  ? import.meta.env.VITE_ACCESS_TOKEN || null
  : null;

export const setAccessToken = (token) => {
  accessToken = token || null;
};

// header 모드에서 사용할 리프레시 토큰 (localStorage 보관)
const REFRESH_TOKEN_KEY = 'easyrent_refresh_token';

export const setRefreshToken = (token) => {
  if (token) {
    localStorage.setItem(REFRESH_TOKEN_KEY, token);
  } else {
    localStorage.removeItem(REFRESH_TOKEN_KEY);
  }
};

export const getRefreshToken = () => {
  return localStorage.getItem(REFRESH_TOKEN_KEY);
};

// 요청 인터셉터 - header 모드에서만 Authorization 헤더 추가
apiClient.interceptors.request.use((config) => {
  if (AUTH_MODE === 'header' && accessToken) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

// ===========================
// 응답 인터셉터 - 토큰 만료 시 재발급
// - cookie 모드: /api/v1/auth/refresh-cookie (HttpOnly 쿠키 기반)
// - header 모드: /api/v1/auth/refresh (refreshToken → 새 accessToken)
// ===========================

let refreshPromise = null;

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const { config, response } = error || {};

    if (!response || !config) {
      return Promise.reject(error);
    }

    // 401이 아니면 그대로 에러 반환
    if (response.status !== 401) {
      return Promise.reject(error);
    }

    // 이미 재시도한 요청이면 무한 루프 방지
    if (config.__isRetry) {
      return Promise.reject(error);
    }

    if (AUTH_MODE === 'cookie') {
      // refresh-cookie 호출 자체에서 401이 나면 중단
      if (config.url.includes('/api/v1/auth/refresh-cookie')) {
        if (typeof window !== 'undefined') window.location.href = '/login';
        return Promise.reject(error);
      }

      try {
        if (!refreshPromise) {
          refreshPromise = apiClient
            .post('/api/v1/auth/refresh-cookie')
            .finally(() => { refreshPromise = null; });
        }
        await refreshPromise;
        config.__isRetry = true;
        return apiClient(config);
      } catch (refreshError) {
        if (typeof window !== 'undefined') window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    if (AUTH_MODE === 'header') {
      // refresh 호출 자체에서 401이 나면 중단
      if (config.url.includes('/api/v1/auth/refresh')) {
        setRefreshToken(null);
        if (typeof window !== 'undefined') window.location.href = '/login';
        return Promise.reject(error);
      }

      const storedRefreshToken = getRefreshToken();
      if (!storedRefreshToken) {
        if (typeof window !== 'undefined') window.location.href = '/login';
        return Promise.reject(error);
      }

      try {
        if (!refreshPromise) {
          refreshPromise = apiClient
            .post('/api/v1/auth/refresh', { refreshToken: storedRefreshToken })
            .finally(() => { refreshPromise = null; });
        }
        const refreshResponse = await refreshPromise;
        const newAccessToken = refreshResponse.data?.accessToken;
        const newRefreshToken = refreshResponse.data?.refreshToken;
        if (newRefreshToken) {
          setRefreshToken(newRefreshToken);
        }
        if (newAccessToken) {
          setAccessToken(newAccessToken);
        }
        config.__isRetry = true;
        return apiClient(config);
      } catch (refreshError) {
        setRefreshToken(null);
        if (typeof window !== 'undefined') window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);
