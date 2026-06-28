/* user coupon api - 실제 백엔드 연동 */
import { apiClient } from '../httpClient';

/**
 * 사용 가능한 쿠폰 조회
 * - 백엔드 API: GET /api/v1/coupons?status=ISSUED
 */
export const getAvailableCoupons = async () => {
    try {
        const response = await apiClient.get('/api/v1/coupons', {
            params: { status: 'ISSUED' }
        });

        const coupons = response.data.coupons || [];

        return coupons.map(coupon => ({
            id: coupon.id,
            couponCode: coupon.couponCode,
            title: coupon.couponName,
            description: coupon.minOrderAmount > 0
                ? `${coupon.minOrderAmount.toLocaleString()}원 이상 결제 시`
                : '조건 없음',
            discount: coupon.discountValue,
            discountType: coupon.discountType,
            expiryDate: coupon.validUntil
        }));
    } catch (error) {
        console.error('사용 가능한 쿠폰 조회 실패:', error);
        return [];
    }
};

/**
 * 사용한 쿠폰 조회
 * - 백엔드 API: GET /api/v1/coupons?status=USED
 */
export const getUsedCoupons = async () => {
    try {
        const response = await apiClient.get('/api/v1/coupons', {
            params: { status: 'USED' }
        });

        const coupons = response.data.coupons || [];

        return coupons.map(coupon => ({
            id: coupon.id,
            title: coupon.couponName,
            description: coupon.minOrderAmount > 0
                ? `${coupon.minOrderAmount.toLocaleString()}원 이상 결제 시`
                : '조건 없음',
            discount: coupon.discountValue,
            discountType: coupon.discountType,
            expiryDate: coupon.validUntil
        }));
    } catch (error) {
        console.error('사용한 쿠폰 조회 실패:', error);
        return [];
    }
};

/**
 * 사용/만료된 쿠폰 조회 (최근 N일 이내)
 * - 백엔드 API: GET /api/v1/coupons/used-expired?withinDays=7
 */
export const getUsedExpiredCoupons = async (withinDays = 7) => {
    try {
        const response = await apiClient.get('/api/v1/coupons/used-expired', {
            params: { withinDays }
        });

        const raw = response.data?.coupons ?? response.data?.content;
        const coupons = Array.isArray(raw) ? raw : [];

        return coupons.map(coupon => ({
            id: coupon.id,
            couponCode: coupon.couponCode,
            title: coupon.couponName,
            description: coupon.minOrderAmount > 0
                ? `${coupon.minOrderAmount.toLocaleString()}원 이상 결제 시`
                : '조건 없음',
            discount: coupon.discountValue,
            discountType: coupon.discountType,
            expiryDate: coupon.validUntil,
            status: coupon.status
        }));
    } catch (error) {
        console.error('사용/만료된 쿠폰 조회 실패:', error);
        return [];
    }
};

/**
 * 쿠폰 검증 (결제 전 유효성 확인)
 * - 백엔드 API: POST /api/v1/coupons/validate
 */
export const applyCoupon = async (couponCode, amount) => {
    console.log("apply coupon:", couponCode);
    const response = await apiClient.post('/api/v1/coupons/validate', {
        couponCode,
        amount
    });
    return response.data;
};

/**
 * 쿠폰 사용 (결제 시)
 * - 백엔드 API: POST /api/v1/coupons/use
 */
export const useCoupon = async (couponId, paymentId) => {
    console.log("use coupon:", couponId, "for payment:", paymentId);
    const response = await apiClient.post('/api/v1/coupons/use', {
        couponId,
        paymentId
    });
    return response.data;
};

/**
 * 쿠폰 적용 취소
 * - TODO: 백엔드에 쿠폰 취소 API 추가 필요
 */
export const cancelCoupon = async (couponId) => {
    console.log("cancel coupon:", couponId);
    // 백엔드에 취소 API가 없으므로 임시로 성공 반환
    return { success: true, message: '쿠폰 적용이 취소되었습니다.' };
};

// ==================== 결제 모달용 쿠폰 API ====================

// 더미 데이터
const DUMMY_PAYMENT_COUPONS = [
    {
        id: 1,
        title: '신규 가입 축하',
        description: '첫 결제 수수료 0.5% 할인',
        discountRate: 0.5,
        expiryDate: '2026-02-28',
        isOn: true // 이미 적용 중인 쿠폰
    },
    {
        id: 2,
        title: '신규 가입 축하',
        description: '첫 결제 수수료 0.5% 할인',
        discountRate: 0.5,
        expiryDate: '2026-02-28',
        isOn: false
    }
];

/**
 * 결제 모달용 쿠폰 리스트 조회
 * - 백엔드 API: GET /api/v1/coupons/payment
 */
export const getCoupons = async () => {
    console.log("get coupons for payment modal");
    // [API 연동] 아래 주석 해제
    // const response = await apiClient.get('/api/v1/coupons/payment');
    // return response.data;

    // [API 연동] 삭제 필요 - 더미 데이터 반환
    return {
        coupons: DUMMY_PAYMENT_COUPONS
    };
};

/**
 * 결제 모달용 쿠폰 적용
 * - 백엔드 API: POST /api/v1/coupons/apply
 */
export const applyPaymentCoupon = async (couponId) => {
    console.log("apply payment coupon:", couponId);
    // [API 연동] 아래 주석 해제
    // const response = await apiClient.post('/api/v1/coupons/apply', { couponId });
    // return response.data;

    // [API 연동] 삭제 필요 - 더미 데이터 반환
    return { success: true };
};
