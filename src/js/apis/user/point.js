/* 포인트 api - 실제 백엔드 연동 */
import { apiClient } from '../httpClient';

/**
 * 포인트 잔액 조회
 * - 백엔드 API: GET /api/v1/points (페이징)
 * - 첫 페이지만 조회해서 총 포인트 계산
 */
/**
 * 포인트 잔액 조회
 * - 백엔드 API: GET /api/v1/points
 * - 응답의 balance 필드 사용
 */
export const getPoints = async () => {
  try {
    const response = await apiClient.get('/api/v1/points', {
      params: { page: 0, size: 1 } // 잔액만 필요하므로 최소 사이즈
    });

    const { balance, points } = response.data;

    return {
      totalPoints: balance || 0,
      expiringPoints: 0, // 임시 0 처리
      expiringDate: null,
    };
  } catch (error) {
    console.error('포인트 조회 실패:', error);
    return {
      totalPoints: 0,
      expiringPoints: 0,
      expiringDate: null,
    };
  }
};

/**
 * 포인트 내역 조회 (페이징)
 */
export const getPointHistory = async (page = 0, size = 20) => {
  try {
    const response = await apiClient.get('/api/v1/points', {
      params: { page, size }
    });

    // 백엔드 응답 매핑: points 필드에서 데이터 가져오기
    const points = response.data.points || [];

    return points.map(point => ({
      id: point.id,
      amount: Math.abs(point.amount || 0),
      type: point.point_type === 'EARN' ? 'earn' : point.point_type === 'USE' ? 'use' : 'expire',
      description: point.description || '',
      createdAt: point.created_at,
      expiredAt: point.expired_at,
      balance: point.balance || 0,
    }));
  } catch (error) {
    console.error('포인트 내역 조회 실패:', error);
    return [];
  }
};

/**
 * 보유 쿠폰 조회
 * - 백엔드 API: GET /api/v1/coupons
 * - 응답의 coupons 필드 사용
 */
export const getCoupons = async () => {
  try {
    const response = await apiClient.get('/api/v1/coupons', {
      params: { status: 'ISSUED' }
    });

    return (response.data.coupons || []).map(coupon => ({
      id: coupon.id,
      name: coupon.couponName,
      amount: coupon.discountValue,
      minOrderAmount: coupon.minOrderAmount,
      expiredAt: coupon.validUntil,
      status: coupon.status
    }));
  } catch (error) {
    console.error('쿠폰 조회 실패:', error);
    return [];
  }
};
