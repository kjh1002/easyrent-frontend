import { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import { getPaymentDetail } from '../../js/apis/contracts/pay'
import ContentPayDetailSkeleton from './MyPayDetailSkeleton'

import '../../styles/myPayDetail/ContentPayDetail.css'

const STATUS_MAP = {
  completed: '결제 완료',
  transferring: '송금 중',
  transferred: '송금 완료',
  transfer_failed: '송금 실패',
  cancelled: '결제 취소',
  pending: '결제 대기',
  failed: '결제 실패',
}

const STATUS_INFO_MAP = {
  completed: '결제가 완료되었어요. 납부일이 되면 집주인에게 송금해 드릴게요',
  transferring: '오늘 집주인에게 월세를 송금해 드릴게요',
  transferred: '결제하신 월세를 집주인에게 송금 완료했어요',
  transfer_failed: '입력하신 임대인 계좌로 송금하지 못했어요. 결제 취소 후 월세 정보에서 계좌를 수정해 주세요',
}

const CANCEL_BUTTON_MAP = {
  completed: { label: '결제 취소', disabled: false },
  transfer_failed: { label: '결제 취소', disabled: false },
  transferring: { label: '취소 불가', disabled: true },
  cancelled: { label: '결제 취소 완료', disabled: true },
}

const CANCEL_REQUESTED_INFO = '취소 요청이 접수되었습니다. PG사 정책에 따라 영업일 기준 3~5일 소요될 수 있습니다.'

const formatAmount = (amount) => amount.toLocaleString() + '원'

export default function ContentPayDetail({ onCancelClick }) {
  const { id } = useParams()
  const [detail, setDetail] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    const fetchDetail = async () => {
      setLoading(true)
      try {
        const data = await getPaymentDetail(id)
        if (cancelled) return
        setDetail(data)
      } catch (error) {
        if (import.meta.env.DEV) console.debug('[ContentPayDetail] 결제 상세 조회 실패:', error)
        if (cancelled) return
        setDetail(null)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    fetchDetail()
    return () => { cancelled = true }
  }, [id])

  if (loading) return <ContentPayDetailSkeleton />
  // 조회 실패 시에는 아무것도 그리지 않음
  if (!detail) return null

  const isCancelled = detail.status === 'cancelled'
  // 날짜 추론으로 'transferring' 이 됐어도 서버가 취소 가능(송금 전)이라고 하면 완료 상태로 본다
  const displayStatus = detail.status === 'transferring' && detail.cancelable === true ? 'completed' : detail.status
  // 완료 상태라도 서버가 취소 불가로 판정하면(선정산·마감 경과) 버튼만 '취소 불가'로 표시
  // 취소 요청 접수(PG 처리 대기) — 스타일은 기존 상태 것을 쓰고 문구만 바꾼다
  const cancelRequested = detail.cancelRequested && !isCancelled
  const cancelButton = cancelRequested
    ? { label: '취소 처리 중', disabled: true }
    : (displayStatus === 'completed' || displayStatus === 'transfer_failed') && detail.cancelable === false
      ? CANCEL_BUTTON_MAP.transferring
      : CANCEL_BUTTON_MAP[displayStatus]
  const statusInfo = cancelRequested ? CANCEL_REQUESTED_INFO : STATUS_INFO_MAP[displayStatus]
  const totalLabel = isCancelled ? '결제 취소 금액' : '총 결제 금액'

  return (
    <div className={`payDetail-content${isCancelled ? ' cansel' : ''}`}>
      {/* 상단 요약 */}
      <div className={`payDetail-summary status-${displayStatus}`}>
        <div className='payDetail-summaryTop'>
          <p className='payDetail-summaryAmount'>{formatAmount(detail.amount)}</p>
          <div className='payDetail-summaryBadge'>
            <p className='payDetail-summaryBadgeText'>{cancelRequested ? '취소 처리 중' : STATUS_MAP[displayStatus]}</p>
          </div>
        </div>
        <p className='payDetail-summaryId'>{detail.paymentId}</p>
        {statusInfo && (
          <div className='payDetail-summaryBottom'>
            <p className='payDetail-summaryInfo'>{statusInfo}</p>
          </div>
        )}
      </div>

      {/* 결제 정보 */}
      <div className='payDetail-card'>
        <div className='payDetail-cardHeader'>
          <p className='payDetail-cardTitle'>결제 정보</p>
          <div className='payDetail-cardDivider' />
        </div>
        <div className='payDetail-cardBody'>
          <div className='payDetail-cardRow'>
            <p className='payDetail-cardLabel'>결제 유형</p>
            <p className='payDetail-cardValue'>{detail.paymentInfo.type}</p>
          </div>
          <div className='payDetail-cardRow'>
            <p className='payDetail-cardLabel'>승인 일시</p>
            <p className='payDetail-cardValue'>{detail.paymentInfo.approvedAt}</p>
          </div>
          <div className='payDetail-cardRow'>
            <p className='payDetail-cardLabel'>월세 납부일</p>
            <p className='payDetail-cardValue'>{detail.paymentInfo.paymentDay}</p>
          </div>
          {detail.paymentInfo.transferredAt && (
            <div className='payDetail-cardRow'>
              <p className='payDetail-cardLabel'>송금 일시</p>
              <p className='payDetail-cardValue'>{detail.paymentInfo.transferredAt}</p>
            </div>
          )}
          {detail.paymentInfo.cancelledAt && detail.status !== 'transfer_failed' && (
            <div className='payDetail-cardRow'>
              <p className='payDetail-cardLabel'>취소 일시</p>
              <p className='payDetail-cardValue'>{detail.paymentInfo.cancelledAt}</p>
            </div>
          )}
        </div>
      </div>

      {/* 결제 수단 */}
      <div className='payDetail-card'>
        <div className='payDetail-cardHeader'>
          <p className='payDetail-cardTitle'>결제 수단</p>
          <div className='payDetail-cardDivider' />
        </div>
        <div className='payDetail-cardBody'>
          <div className='payDetail-cardRow'>
            <p className='payDetail-cardLabel'>결제 방법</p>
            <p className='payDetail-cardValue'>{detail.paymentMethod.method}</p>
          </div>
          <div className='payDetail-cardRow'>
            <p className='payDetail-cardLabel'>카드 번호</p>
            <p className='payDetail-cardValue'>{detail.paymentMethod.cardNumber}</p>
          </div>
          <div className='payDetail-cardRow'>
            <p className='payDetail-cardLabel'>승인번호</p>
            <p className='payDetail-cardValue'>{detail.paymentMethod.approvalNumber}</p>
          </div>
        </div>
      </div>

      {/* 금액 상세 */}
      <div className='payDetail-card'>
        <div className='payDetail-cardHeader'>
          <p className='payDetail-cardTitle'>금액 상세</p>
          <div className='payDetail-cardDivider' />
        </div>
        <div className='payDetail-cardBody payDetail-cardBodyAmount'>
          {/* 결제 후 계약 금액이 바뀌었으면 현재 계약값 대신 결제 당시 기준금액을 보여준다 (항목 합 = 총액 유지) */}
          {detail.amountDetail.baseAmount > 0 &&
          detail.amountDetail.rent + detail.amountDetail.managementFee !== detail.amountDetail.baseAmount ? (
            <div className='payDetail-cardRow'>
              <p className='payDetail-cardLabel'>월세·관리비 (결제 당시)</p>
              <p className='payDetail-cardValue'>{formatAmount(detail.amountDetail.baseAmount)}</p>
            </div>
          ) : (
            <>
              <div className='payDetail-cardRow'>
                <p className='payDetail-cardLabel'>월세</p>
                <p className='payDetail-cardValue'>{formatAmount(detail.amountDetail.rent)}</p>
              </div>
              <div className='payDetail-cardRow'>
                <p className='payDetail-cardLabel'>관리비</p>
                <p className='payDetail-cardValue'>{formatAmount(detail.amountDetail.managementFee)}</p>
              </div>
            </>
          )}
          <div className='payDetail-cardRow'>
            <p className='payDetail-cardLabel'>수수료 ({detail.amountDetail.feeRate}%)</p>
            <p className='payDetail-cardValue'>{formatAmount(detail.amountDetail.fee)}</p>
          </div>
          {detail.amountDetail.preSettlementFee > 0 && (
            <div className='payDetail-cardRow'>
              <p className='payDetail-cardLabel'>선정산 수수료</p>
              <p className='payDetail-cardValue'>{formatAmount(detail.amountDetail.preSettlementFee)}</p>
            </div>
          )}
          {detail.amountDetail.vat != null && (
            <div className='payDetail-cardRow'>
              <p className='payDetail-cardLabel'>부가세</p>
              <p className='payDetail-cardValue'>{formatAmount(detail.amountDetail.vat)}</p>
            </div>
          )}
          {(detail.amountDetail.couponName || detail.amountDetail.couponDiscount > 0) && (
            <div className='payDetail-cardRow'>
              <p className='payDetail-cardLabel'>쿠폰{detail.amountDetail.couponName ? ` (${detail.amountDetail.couponName})` : ''}</p>
              {/* 수수료율 할인 쿠폰은 위 수수료에 이미 반영돼 있어 금액을 다시 빼지 않는다 */}
              <p className='payDetail-cardValue'>
                {detail.amountDetail.couponDiscount > 0 ? `-${formatAmount(detail.amountDetail.couponDiscount)}` : '수수료에 적용'}
              </p>
            </div>
          )}
          {detail.amountDetail.pointDiscount > 0 && (
            <div className='payDetail-cardRow'>
              <p className='payDetail-cardLabel'>포인트 사용</p>
              <p className='payDetail-cardValue'>-{formatAmount(detail.amountDetail.pointDiscount)}</p>
            </div>
          )}
          <div className='payDetail-cardTotal'>
            <p className='payDetail-cardTotalLabel'>{totalLabel}</p>
            <p className='payDetail-cardTotalValue'>{formatAmount(detail.amountDetail.total)}</p>
          </div>
        </div>
      </div>

      {/* 임차인 / 수취인 정보 */}
      <div className='payDetail-card'>
        <div className='payDetail-cardHeader'>
          <p className='payDetail-cardTitle'>임차인 정보</p>
          <div className='payDetail-cardDivider' />
        </div>
        <div className='payDetail-cardBody'>
          <div className='payDetail-cardRow'>
            <p className='payDetail-cardLabel'>이름</p>
            <p className='payDetail-cardValue'>{detail.tenant.name}</p>
          </div>
          <div className='payDetail-cardRow'>
            <p className='payDetail-cardLabel'>주소</p>
            <p className='payDetail-cardValue'>{detail.tenant.address}</p>
          </div>
        </div>

        <div className='payDetail-cardHeader payDetail-cardHeaderSub'>
          <p className='payDetail-cardTitle'>수취인 정보</p>
          <div className='payDetail-cardDivider' />
        </div>
        <div className='payDetail-cardBody'>
          <div className='payDetail-cardRow'>
            <p className='payDetail-cardLabel'>이름</p>
            <p className='payDetail-cardValue'>{detail.recipient.name}</p>
          </div>
          <div className='payDetail-cardRow'>
            <p className='payDetail-cardLabel'>은행</p>
            <p className='payDetail-cardValue'>{detail.recipient.bank}</p>
          </div>
          <div className='payDetail-cardRow'>
            <p className='payDetail-cardLabel'>계좌번호</p>
            <p className='payDetail-cardValue'>{detail.recipient.accountNumber}</p>
          </div>
        </div>
      </div>

      {cancelButton && (
        <button
          className={`payDetail-cancelButton status-${cancelButton.disabled && displayStatus !== 'cancelled' ? "transferring" : displayStatus}`}
          disabled={cancelButton.disabled}
          onClick={onCancelClick}
        >
          {cancelButton.label}
        </button>
      )}
    </div>
  )
}
