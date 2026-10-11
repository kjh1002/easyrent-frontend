import { getUserFee } from '../apis/user/fee';
import { getAvailableCoupons } from '../apis/user/coupon';

const STORAGE_KEY = 'easyrent_min_fee_rate_v2'; // v2: 기본 수수료 2.9% 전환 — 이전 1.95% 캐시 무효화

const readStorage = () => {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (e) {
    console.warn('[minFeeRate] 로컬 스토리지 파싱 실패:', e);
    return null;
  }
};

export const getMinFeeRateFromStorage = () => {
  const parsed = readStorage();
  return parsed && typeof parsed.rate === 'number' ? parsed.rate : null;
};

/** 최소 수수료 계산에 사용된 쿠폰 id (없으면 null) */
export const getMinFeeRateCouponIdFromStorage = () => {
  const parsed = readStorage();
  return parsed && parsed.couponId != null ? parsed.couponId : null;
};

export const saveMinFeeRateToStorage = (rate, couponId = null) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        rate,
        couponId,
        updatedAt: Date.now(),
      })
    );
  } catch (e) {
    console.warn('[minFeeRate] 로컬 스토리지 저장 실패:', e);
  }
};

export const clearMinFeeRateFromStorage = () => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.warn('[minFeeRate] 로컬 스토리지 삭제 실패:', e);
  }
};

/**
 * 쿠폰 목록에서 수수료를 가장 많이 깎아주는 FEE_DISCOUNT 쿠폰 1개 반환.
 * 적용 가능한 쿠폰이 없으면 null.
 */
export const findBestFeeCoupon = (coupons = []) => {
  if (!Array.isArray(coupons) || coupons.length === 0) return null;

  const feeDiscountCoupons = coupons.filter((c) => c.discountType === 'FEE_DISCOUNT');
  if (feeDiscountCoupons.length === 0) return null;

  return feeDiscountCoupons.reduce((best, current) => {
    const bestDiscount = Number(best.discount ?? best.discountValue ?? 0);
    const currentDiscount = Number(current.discount ?? current.discountValue ?? 0);
    return currentDiscount > bestDiscount ? current : best;
  });
};

/**
 * 기본 수수료율과 쿠폰 목록으로 "최소 수수료율" 계산
 * - FEE_DISCOUNT 중 가장 큰 할인 1개만 합연산 차감 (%p 단위)
 * - 그 외 타입은 수수료율에 반영하지 않음
 */
export const computeMinFeeRate = (baseFeeRate, coupons = []) => {
  const base = typeof baseFeeRate === 'number' ? baseFeeRate : 2.9;
  if (!Array.isArray(coupons) || coupons.length === 0) return base;

  const feeDiscountCoupons = coupons.filter((c) => c.discountType === 'FEE_DISCOUNT');
  if (feeDiscountCoupons.length === 0) return base;

  const maxDiscount = feeDiscountCoupons.reduce((max, c) => {
    const v = Number(c.discount ?? c.discountValue ?? 0);
    return v > max ? v : max;
  }, 0);

  return Math.max(0, base - maxDiscount);
};

/**
 * 서버에서 수수료 + 사용 가능한 쿠폰을 조회해
 * 최소 수수료율을 계산하고 로컬 스토리지에 캐시한다.
 */
export const refreshMinFeeRate = async () => {
  try {
    const [feeData, coupons] = await Promise.all([
      getUserFee().catch(() => ({ feeRate: 2.9 })),
      getAvailableCoupons().catch(() => []),
    ]);

    const baseFeeRate =
      feeData && typeof feeData.feeRate === 'number' ? feeData.feeRate : 2.9;

    const minRate = computeMinFeeRate(baseFeeRate, coupons);
    const bestCoupon = findBestFeeCoupon(coupons);
    saveMinFeeRateToStorage(minRate, bestCoupon?.id ?? null);
    return minRate;
  } catch (e) {
    // 401 (비로그인) 등 오류 시 캐시만 정리하고 에러는 상위에 위임
    clearMinFeeRateFromStorage();
    throw e;
  }
};

