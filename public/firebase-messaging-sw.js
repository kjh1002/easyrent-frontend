/**
 * FCM 백그라운드 푸시 수신용 서비스 워커
 * - 탭이 닫혀 있거나 백그라운드일 때 푸시가 오면 여기서 알림을 표시합니다.
 * - Firebase Console > 프로젝트 설정 > Cloud Messaging 에서 확인한 설정과 동일하게 맞추세요.
 */

importScripts('https://www.gstatic.com/firebasejs/10.7.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.7.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: 'FIREBASE_API_KEY_REMOVED',
  authDomain: 'zette-41655.firebaseapp.com',
  projectId: 'zette-41655',
  storageBucket: 'zette-41655.firebasestorage.app',
  messagingSenderId: '71701179393',
  appId: '1:71701179393:web:d59c33650358fdabbba400',
});

const messaging = firebase.messaging();

// 백그라운드에서 푸시 수신 시 알림 표시
messaging.onBackgroundMessage(function (payload) {
  const notificationTitle = payload.notification?.title || payload.data?.title || '알림';
  const notificationOptions = {
    body: payload.notification?.body || payload.data?.body || '',
    icon: payload.notification?.icon || '/favicon.ico',
    data: payload.data || {},
  };
  return self.registration.showNotification(notificationTitle, notificationOptions);
});
