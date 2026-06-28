import { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import { getPaymentDetail } from '../../js/apis/contracts/pay'

import '../../styles/myPayDetail/ContentPayDetail.css'

const STATUS_MAP = {
  completed: '결제 완료',
  transferring: '송금 중',
  transferred: '송금 완료',
  cancelled: '결제 취소',
  pending: '결제 대기',
  failed: '결제 실패',
}

const STATUS_INFO_MAP = {
  completed: '결제가 완료되었어요. 납부일이 되면 집주인에게 송금해 드릴게요',
  transferring: '오늘 집주인에게 월세를 송금해 드릴게요',
  transferred: '결제하신 월세를 집주인에게 송금 완료했어요',
}

const CANCEL_BUTTON_MAP = {
  completed: { label: '결제 취소', disabled: false },
  transferring: { label: '취소 불가', disabled: true },
  cancelled: { label: '결제 취소 완료', disabled: true },
}

const formatAmount = (amount) => amount.toLocaleString() + '원'

export default function ContentPayDetail({ onCancelClick }) {
  const { id } = useParams()
  const [detail, setDetail] = useState(null)

  useEffect(() => {
    const fetchDetail = async () => {
      const data = await getPaymentDetail(id)
      setDetail(data)
    }
    fetchDetail()
  }, [id])

  if (!detail) return null

  const isCancelled = detail.status === 'cancelled'
  const displayStatus = detail.transferredAt && !isCancelled ? 'transferred' : detail.status
  const totalLabel = isCancelled ? '결제 취소 금액' : '총 결제 금액'

  return (
    <div className={`payDetail-content${isCancelled ? ' cansel' : ''}`}>
      {/* 상단 요약 */}
      <div className={`payDetail-summary status-${displayStatus}`}>
        <div className='payDetail-summaryTop'>
          <p className='payDetail-summaryAmount'>{formatAmount(detail.amount)}</p>
          <div className='payDetail-summaryBadge'>
            <p className='payDetail-summaryBadgeText'>{STATUS_MAP[displayStatus]}</p>
          </div>
        </div>
        <p className='payDetail-summaryId'>{detail.paymentId}</p>
        {STATUS_INFO_MAP[displayStatus] && (
          <div className='payDetail-summaryBottom'>
            <p className='payDetail-summaryInfo'>{STATUS_INFO_MAP[displayStatus]}</p>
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
          {detail.paymentInfo.cancelledAt && (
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
          <div className='payDetail-cardRow'>
            <p className='payDetail-cardLabel'>월세</p>
            <p className='payDetail-cardValue'>{formatAmount(detail.amountDetail.rent)}</p>
          </div>
          <div className='payDetail-cardRow'>
            <p className='payDetail-cardLabel'>관리비</p>
            <p className='payDetail-cardValue'>{formatAmount(detail.amountDetail.managementFee)}</p>
          </div>
          <div className='payDetail-cardRow'>
            <p className='payDetail-cardLabel'>수수료 ({detail.amountDetail.feeRate}%)</p>
            <p className='payDetail-cardValue'>{formatAmount(detail.amountDetail.fee)}</p>
          </div>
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

      {CANCEL_BUTTON_MAP[displayStatus] && (
        <button
          className={`payDetail-cancelButton status-${displayStatus}`}
          disabled={CANCEL_BUTTON_MAP[displayStatus].disabled}
          onClick={onCancelClick}
        >
          {CANCEL_BUTTON_MAP[displayStatus].label}
        </button>
      )}
    </div>
  )
}
