/**
 * Firebase 초기화 및 FCM(Cloud Messaging) 유틸
 *
 * - 앱에서 FCM 토큰을 받아 백엔드에 등록하려면:
 *   src/js/apis/user/deviceToken.js 의 registerFCMToken() 을
 *   "로그인 성공 후" 또는 "이미 로그인된 상태로 앱 진입 시" 한 번 호출해 주세요.
 *   (예: App.jsx, Home.jsx 마운트 시 또는 로그인 콜백 후)
 *
 * - 백그라운드 푸시 수신은 public/firebase-messaging-sw.js 서비스 워커에서 처리합니다.
 */

import { initializeApp } from 'firebase/app';
import { getMessaging, getToken, onMessage, isSupported } from 'firebase/messaging';

// Firebase 프로젝트 설정 (환경변수로 옮기려면 .env에 VITE_ 접두사로 넣고 import.meta.env.VITE_* 사용)
const firebaseConfig = {
  apiKey: 'FIREBASE_API_KEY_REMOVED',
  authDomain: 'easyrent-b0184.firebaseapp.com',
  projectId: 'easyrent-b0184',
  storageBucket: 'easyrent-b0184.firebasestorage.app',
  messagingSenderId: '102745496567',
  appId: '1:102745496567:web:b386317073b38d86d5acf2',
  measurementId: 'G-TSMRW2G9Z4',
};

/**
 * FCM Web Push용 VAPID 키
 * Firebase Console > 프로젝트 설정 > Cloud Messaging > "웹 푸시 인증서" 에서 생성 후 여기 넣으세요.
 */
const VAPID_KEY = import.meta.env.VITE_FIREBASE_VAPID_KEY || '';

// Firebase 앱 초기화 (한 번만)
const app = initializeApp(firebaseConfig);

/** Messaging 인스턴스 (웹 브라우저 환경에서만 생성, SSR 대비) */
let messaging = null;
let messagingPromise = null;
async function getMessagingInstance() {
  if (typeof window === 'undefined') return null;
  // RN WebView에서는 웹 푸시를 초기화하지 않는다.
  if (typeof window.ReactNativeWebView?.postMessage === 'function') return null;
  if (messaging) return messaging;
  if (!messagingPromise) {
    messagingPromise = (async () => {
      // WKWebView has no Service Worker/Push APIs. Check before constructing FCM.
      if (!(await isSupported())) return null;
      messaging = getMessaging(app);
      return messaging;
    })().catch(() => null).finally(() => { messagingPromise = null; });
  }
  return messagingPromise;
}

/**
 * 알림 권한 요청 후 FCM 토큰 발급
 * @returns {Promise<string|null>} 토큰 문자열. 권한 거부/에러 시 null
 */
export async function getFCMToken() {
  const msg = await getMessagingInstance();
  if (!msg) return null;
  if (!VAPID_KEY) {
    console.warn('[FCM] VITE_FIREBASE_VAPID_KEY가 없습니다. .env에 VAPID 키를 설정하세요.');
    return null;
  }
  try {
    // 알림 권한 먼저 요청 (일부 브라우저는 getToken 전에 필요)
    const permission = await Notification.requestPermission();
    if (permission !== 'granted') {
      console.warn('[FCM] 알림 권한이 허용되지 않았습니다.', permission);
      return null;
    }
    const token = await getToken(msg, { vapidKey: VAPID_KEY });
    return token || null;
  } catch (e) {
    console.error('[FCM] getToken 실패:', e);
    return null;
  }
}

/**
 * 앱이 포그라운드일 때(탭 열려 있을 때) 푸시 메시지 수신 콜백 등록
 * @param {(payload: import('firebase/messaging').MessagePayload) => void} callback - 메시지 수신 시 호출 (토스트/알림 표시 등)
 * @returns {() => void} 구독 해제 함수 (호출 시 리스너 제거)
 */
export function onForegroundMessage(callback) {
  let disposed = false;
  let unsubscribe = () => {};
  void getMessagingInstance().then((msg) => {
    if (msg && !disposed) unsubscribe = onMessage(msg, callback);
  }).catch(() => {}); // Optional push must never prevent the customer UI from loading.
  return () => { disposed = true; unsubscribe(); };
}

export { app };
