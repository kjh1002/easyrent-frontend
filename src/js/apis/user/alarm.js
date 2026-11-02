/* alarm api */
import { apiClient } from '../httpClient';
import noticeIcon from '@img/alarm/notice.svg';
import paymentSuccessIcon from '@img/alarm/payment-success.svg';
import paymentFailedIcon from '@img/alarm/payment-failed.svg';
import paymentScheduledIcon from '@img/alarm/payment-scheduled.svg';
import contractActiveIcon from '@img/alarm/contract-active.svg';
import reviewPendingIcon from '@img/alarm/review-pending.svg';
import reviewRejectedIcon from '@img/alarm/review-rejected.svg';
import percentIcon from '@img/ad/percent-icon.svg';

/**
 * 백엔드 알림 타입을 프론트엔드 형식으로 변환
 */
const NOTIFICATION_TYPE_MAP = {
  PAYMENT_COMPLETE: {
    label: '결제 완료 알림',
    iconUrl: paymentSuccessIcon
  },
  PAYMENT_FAIL: {
    label: '결제 실패 알림',
    iconUrl: paymentFailedIcon
  },
  PAYMENT_UPCOMING: {
    label: '결제 예정 알림',
    iconUrl: paymentScheduledIcon
  },
  PAYMENT_CHANGE: {
    label: '결제 변경 알림',
    iconUrl: noticeIcon
  },
  COUPON_EXPIRE: {
    label: '쿠폰 만료 알림',
    iconUrl: percentIcon
  },
  EVENT: {
    label: '이벤트 알림',
    iconUrl: percentIcon
  },
  ANNOUNCEMENT: {
    label: '공지사항',
    iconUrl: noticeIcon
  },
  MARKETING: {
    label: '마케팅 알림',
    iconUrl: percentIcon
  },
  MARKETING_CONSENT: {
    label: '광고성 정보 수신 동의',
    iconUrl: noticeIcon
  },
  CONTRACT_REVIEW: {
    label: '계약 검수 알림',
    iconUrl: reviewPendingIcon
  },
  DORMANCY: {
    label: '휴면 안내',
    iconUrl: noticeIcon
  }
};

// 계약 검수 알림은 타입 하나로 대기/승인/반려를 보내므로 백엔드 제목(ContractService)으로 구분한다.
// 제목이 바뀌면 기본(검수 대기) 아이콘으로 표시된다.
const CONTRACT_REVIEW_ICON_BY_TITLE = {
  '계약서 검수가 완료되었어요': contractActiveIcon,
  '계약서가 반려되었어요': reviewRejectedIcon
};

/**
 * 상대 시간 변환 (예: "1시간 전", "2일 전")
 */
function getRelativeTime(dateString) {
  const now = new Date();
  const past = new Date(dateString);
  const diffMs = now - past;
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);

  if (diffSec < 60) return '방금 전';
  if (diffMin < 60) return `${diffMin}분 전`;
  if (diffHour < 24) return `${diffHour}시간 전`;
  if (diffDay < 7) return `${diffDay}일 전`;

  // 7일 이상이면 날짜 표시
  const month = past.getMonth() + 1;
  const day = past.getDate();
  return `${month}월 ${day}일`;
}

/**
 * 알림 타입별 이동 링크 결정
 * - 백엔드 NotificationType enum 기준
 *   PAYMENT_COMPLETE / PAYMENT_FAIL → relatedId = payment.id
 *   PAYMENT_UPCOMING / PAYMENT_CHANGE → relatedId = contract.id
 *   COUPON_EXPIRE → relatedId = 쿠폰 id
 *   EVENT / ANNOUNCEMENT / MARKETING → relatedId 없음
 *   CONTRACT_REVIEW → relatedId = contract.id
 *   DORMANCY → relatedId = user.id (이동할 화면 없음)
 */
function resolveLinkUrl(type, relatedId) {
  switch (type) {
    case 'PAYMENT_COMPLETE':
    case 'PAYMENT_FAIL':
      return relatedId ? `/my/pay/history/${relatedId}` : '/my/pay/history';
    case 'PAYMENT_UPCOMING':
    case 'PAYMENT_CHANGE':
      return relatedId ? `/pay/${relatedId}` : '/pay';
    case 'COUPON_EXPIRE':
      return '/benefit/coupon';
    case 'EVENT':
    case 'MARKETING':
      return '/benefit';
    case 'ANNOUNCEMENT':
      return relatedId ? `/notice/detail/${relatedId}` : '/notice';
    case 'MARKETING_CONSENT':
      return '/alarm/setting';
    case 'CONTRACT_REVIEW':
      return relatedId ? `/pay/contract/detail/${relatedId}` : '/pay';
    case 'DORMANCY':
      return null;
    default:
      return relatedId ? `/pay/${relatedId}` : null;
  }
}

/**
 * 백엔드 알림 데이터를 프론트엔드 형식으로 변환
 */
function transformNotification(notification) {
  // API returns: notificationType, title, message, sentAt, isRead, relatedId, relatedType
  const type = notification.notificationType || notification.type;
  const typeInfo = NOTIFICATION_TYPE_MAP[type] || {
    label: '알림',
    iconUrl: noticeIcon
  };
  const iconUrl = type === 'CONTRACT_REVIEW'
    ? CONTRACT_REVIEW_ICON_BY_TITLE[notification.title] || typeInfo.iconUrl
    : typeInfo.iconUrl;
  const linkUrl = resolveLinkUrl(type, notification.relatedId);

  return {
    id: notification.id,
    iconUrl,
    label: typeInfo.label,
    title: notification.title,
    message: notification.message,
    description: notification.message,
    time: getRelativeTime(notification.sentAt || notification.createdAt),
    isRead: notification.isRead ?? true,
    unread: !(notification.isRead ?? true),
    link: linkUrl,
    linkUrl,
    rawDate: notification.sentAt || notification.createdAt,
  };
}

/**
 * 알림 목록 조회
 * - 백엔드 API: GET /api/v1/notifications
 */
export const getAlarms = async () => {
  try {
    const response = await apiClient.get('/api/v1/notifications');
    const notifications = response.data.notifications || response.data.content || [];
    return notifications.map(transformNotification);
  } catch (error) {
    console.error('알림 목록 조회 실패:', error);
    return [];
  }
};

/**
 * 알림 읽음 처리
 * - 백엔드 API: PATCH /api/v1/notifications/{id}/read
 */
export const readAlarm = async (alarmId) => {
  try {
    const response = await apiClient.patch(`/api/v1/notifications/${alarmId}/read`);
    return response.data;
  } catch (error) {
    console.error('알림 읽음 처리 실패:', error);
    return { success: false };
  }
};

export const readAllAlarms = async () => {
  const response = await apiClient.patch('/api/v1/notifications/read-all');
  return response.data;
};

/**
 * 알림 설정 조회
 * - 백엔드 API: GET /api/v1/users/me/notification-settings
 * - 백엔드는 snake_case 필드명 사용
 */
export const getAlarmSettings = async () => {
  try {
    const response = await apiClient.get('/api/v1/users/me/notification-settings');
    const settings = response.data;

    // 백엔드 응답을 프론트엔드 형식으로 변환
    return [
      {
        id: 1,
        title: '결제 알림',
        description: '월세 결제와 관련된 중요한 알림입니다',
        required: true,
        items: [
          {
            id: 'notification_payment_3days',
            name: '결제 예정 알림 (3일 전)',
            description: '결제 3일 전에 알려드려요',
            enabled: settings.notification_payment_3days !== false
          },
          {
            id: 'notification_payment_1day',
            name: '결제 예정 알림 (1일 전)',
            description: '결제 하루 전에 알려드려요',
            enabled: settings.notification_payment_1day !== false
          },
          {
            id: 'notification_payment_complete',
            name: '결제 완료 알림',
            description: '결제가 완료되면 알려드려요',
            enabled: settings.notification_payment_complete !== false
          },
          {
            id: 'notification_payment_fail',
            name: '결제 실패 알림',
            description: '결제가 실패하면 즉시 알려드려요',
            enabled: settings.notification_payment_fail !== false
          }
        ]
      },
      {
        id: 2,
        title: '기타 알림',
        description: '공지사항 및 서비스 관련 알림',
        required: false,
        items: [
          {
            id: 'notification_announcement',
            name: '공지사항',
            description: '중요한 서비스 공지를 알려드려요',
            enabled: settings.notification_announcement !== false
          }
        ]
      },
      {
        id: 3,
        title: '광고성 정보 수신 동의',
        description: '동의한 분에게만 쿠폰·이벤트 등 광고성 정보를 보내드려요',
        required: false,
        items: [
          {
            id: 'notification_marketing',
            name: '광고성 정보 수신 동의',
            description: '서비스 이용 혜택 및 광고성 정보 수신',
            enabled: settings.notification_marketing === true
          },
          {
            id: 'notification_coupon_expire',
            name: '쿠폰 만료 알림',
            description: '쿠폰 만료 3일 전에 알려드려요',
            enabled: settings.notification_coupon_expire === true,
            requires: 'notification_marketing'
          },
          {
            id: 'notification_event',
            name: '이벤트 및 프로모션',
            description: '새로운 이벤트와 특별 혜택 소식',
            enabled: settings.notification_event === true,
            requires: 'notification_marketing'
          }
        ]
      }
    ];
  } catch (error) {
    console.error('알림 설정 조회 실패:', error);
    // 에러 시 기본값 반환
    return [
      {
        id: 1,
        title: '결제 알림',
        description: '월세 결제와 관련된 중요한 알림입니다',
        required: true,
        items: [
          { id: 'notification_payment_3days', name: '결제 예정 알림 (3일 전)', description: '결제 3일 전에 알려드려요', enabled: true },
          { id: 'notification_payment_1day', name: '결제 예정 알림 (1일 전)', description: '결제 하루 전에 알려드려요', enabled: true },
          { id: 'notification_payment_complete', name: '결제 완료 알림', description: '결제가 완료되면 알려드려요', enabled: true },
          { id: 'notification_payment_fail', name: '결제 실패 알림', description: '결제가 실패하면 즉시 알려드려요', enabled: true }
        ]
      },
      {
        id: 2,
        title: '기타 알림',
        description: '공지사항 및 서비스 관련 알림',
        required: false,
        items: [
          { id: 'notification_announcement', name: '공지사항', description: '중요한 서비스 공지를 알려드려요', enabled: true }
        ]
      },
      {
        id: 3,
        title: '광고성 정보 수신 동의',
        description: '동의한 분에게만 쿠폰·이벤트 등 광고성 정보를 보내드려요',
        required: false,
        items: [
          { id: 'notification_marketing', name: '광고성 정보 수신 동의', description: '서비스 이용 혜택 및 광고성 정보 수신', enabled: false },
          { id: 'notification_coupon_expire', name: '쿠폰 만료 알림', description: '쿠폰 만료 3일 전에 알려드려요', enabled: false, requires: 'notification_marketing' },
          { id: 'notification_event', name: '이벤트 및 프로모션', description: '새로운 이벤트와 특별 혜택 소식', enabled: false, requires: 'notification_marketing' }
        ]
      }
    ];
  }
};

/**
 * 알림 설정 변경
 * - 백엔드 API: PATCH /api/v1/users/me/notification-settings
 * - 백엔드는 snake_case 필드명 사용
 * @param {object} changes { [itemId]: enabled, ... } 여러 항목을 한 번에 변경 가능
 */
export const updateAlarmSetting = async (changes) => {
  try {
    const response = await apiClient.patch('/api/v1/users/me/notification-settings', changes);
    return response.data;
  } catch (error) {
    console.error('알림 설정 변경 실패:', error);
    throw error;
  }
};
