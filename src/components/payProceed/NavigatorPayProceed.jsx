import { useEffect, useState } from 'react';
import { loadDanalPaymentsSDK } from "@danalpay/javascript-sdk";
import useAnimatedNumber from '../../js/hooks/useAnimatedNumber';
import Skeleton from '../_common/Skeleton';
import { preparePayment } from '../../js/apis/payment';
import '../../styles/payProceed/NavigatorPayProceed.css'

const DRAFT_STORAGE_KEY = 'easyrent.payment.draft'

export default function NavigatorPayProceed({ isActive, totalAmount, paymentInfo, contractId, usedPoints, onShowToast }) {
  const [danal, setDanal] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const animatedTotalAmount = useAnimatedNumber(totalAmount, 400);

  // 선정산 결제는 별도 가맹점으로 처리되므로 결제창 SDK 도 전용 clientKey 로 초기화한다.
  const isPreSettlement = !!paymentInfo?.preSettlement?.applicable;

  // 선정산 여부가 바뀌면 해당 가맹점 clientKey 로 SDK 를 다시 로드한다. 로드 완료 전에는 danal 을 비워
  // (결제 버튼 가드) 잘못된 가맹점으로 결제창이 열리지 않게 한다.
  useEffect(() => {
    let cancelled = false;
    setDanal(null);
    const clientKey = isPreSettlement
      ? import.meta.env.VITE_DANAL_CLIENT_KEY_PRESETTLEMENT || import.meta.env.VITE_DANAL_CLIENT_KEY
      : import.meta.env.VITE_DANAL_CLIENT_KEY;
    loadDanalPaymentsSDK({ clientKey }).then((danalInstance) => {
      if (!cancelled) setDanal(danalInstance);
    });
    return () => {
      cancelled = true;
    };
  }, [isPreSettlement]);

  const handleIntegratedPayment = async () => {
    if (!danal) {
      alert('결제 시스템을 로딩 중입니다. 잠시 후 다시 시도해주세요.');
      return;
    }

    if (!paymentInfo) {
      alert('결제 정보를 불러오는 중입니다. 잠시 후 다시 시도해주세요.');
      return;
    }

    // 화면에 표시된 결제일과 현재 날짜가 다르면(자정 경과 등) 결제 중단 — 표시된 결제일과 동일 포맷으로 비교
    const now = new Date()
    const todayLabel = `${now.getFullYear()}년 ${now.getMonth() + 1}월 ${now.getDate()}일`
    if (paymentInfo.schedule?.paymentDate && paymentInfo.schedule.paymentDate !== todayLabel) {
      onShowToast?.('새로고침 후 다시 시도해주세요.')
      return
    }

    // 납부일이 결제일(오늘)보다 과거이면 차단 — 자정 갱신 직전/직후 등 stale data 가드
    const todayIso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
    const dueIso = paymentInfo.schedule?.nextPaymentDate
    if (dueIso && dueIso < todayIso) {
      onShowToast?.('납부일이 지난 계약은 결제할 수 없어요.')
      return
    }

    if (paymentInfo.paymentBlocked) {
      onShowToast?.('납부일 전 영업일까지만 결제할 수 있어요.')
      return
    }

    // 당일 송금은 납부일 당일 23:30 마감 — 이후엔 당일 결제 불가
    const SAME_DAY_CUTOFF_MINUTES = 23 * 60 + 30
    if (
      paymentInfo.preSettlement?.type === 'SAME_DAY' &&
      now.getHours() * 60 + now.getMinutes() >= SAME_DAY_CUTOFF_MINUTES
    ) {
      onShowToast?.('당일 송금 마감 시간이 지나 결제할 수 없어요.')
      return
    }

    if (isProcessing) return;
    setIsProcessing(true);

    try {
      // 1) BE prepare — orderId/finalAmount/merchantId 발급 + DB에 PENDING Payment 생성
      const appliedCouponId = paymentInfo.benefits?.appliedCoupon?.couponId ?? null
      const prepareResponse = await preparePayment({
        contractId: Number(contractId),
        couponId: appliedCouponId,
        usePoint: usedPoints ?? 0,
      })

      const orderId = prepareResponse.orderId
      const finalAmount = Number(prepareResponse.finalAmount)
      const merchantId = prepareResponse.merchantId

      // 2) success/fail 페이지에서 BE 콜백 호출 시 사용할 식별자 백업
      //    다날 SDK 가 successUrl 에 어떤 쿼리를 붙이는지 의존하지 않게 한다
      sessionStorage.setItem(
        DRAFT_STORAGE_KEY,
        JSON.stringify({
          orderId,
          finalAmount,
          contractId: Number(contractId),
          savedAt: Date.now(),
        })
      )

      // 3) Danal PG 결제창 호출
      //    success/fail 모두 다날이 POST(form-urlencoded) 로 호출하므로 BE redirect 엔드포인트 경유 → FE GET 으로 302
      const frontendOrigin = window.location.origin
      const apiBase =
        import.meta.env.VITE_API_BASE_URL ||
        (import.meta.env.DEV ? 'http://localhost:8080' : 'https://api.easyrent.example.com')
      const redirectQuery = `redirect=${encodeURIComponent(frontendOrigin)}`
      const successRedirectUrl = `${apiBase}/api/v1/payments/success-redirect/${contractId}?${redirectQuery}`
      // 실패 콜백이 어느 주문인지 정확히 알도록 orderId 를 직접 싣는다 (PG 가 안 보내도 서버가 프론트로 전달)
      const failRedirectUrl = `${apiBase}/api/v1/payments/fail-redirect/${contractId}?${redirectQuery}&orderId=${encodeURIComponent(orderId)}`

      danal.requestPayment({
        orderName: prepareResponse.orderName || '월세',
        amount: finalAmount,
        merchantId,
        orderId,
        userId: String(paymentInfo.userId || '1'),
        successUrl: successRedirectUrl,
        failUrl: failRedirectUrl,
        paymentsMethod: 'CARD',
        methods: {
          card: {},
        }
      });
    } catch (err) {
      console.error('결제 준비 실패:', err)
      const message = err?.response?.data?.message || '결제를 시작할 수 없습니다. 잠시 후 다시 시도해주세요.'
      alert(message)
    } finally {
      setIsProcessing(false)
    }
  };

  const formatNumber = (num) => {
    return num?.toLocaleString('ko-KR') ?? '0'
  }

  return (
    <div className='payProceed-navigator'>
      <button
        className={`navigator-button ${isActive && !paymentInfo?.paymentBlocked ? 'active' : ''}`}
        disabled={!isActive || isProcessing || !!paymentInfo?.paymentBlocked}
        onClick={handleIntegratedPayment}
      >
        {paymentInfo ? `${formatNumber(animatedTotalAmount)}원 결제하기` : <><Skeleton variant='text' className='skeleton-navAmount' />원 결제하기</>}
      </button>
    </div>
  )
}
