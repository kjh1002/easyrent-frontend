/* eslint-disable no-console */
import { apiClient } from '../httpClient'

// 기존 imports and 더미 데이터는 그대로 유지...

/**
 * 결제 진행 정보 조회
 * @param {string|number} contractId - 계약 ID
 * @returns {Promise<Object>} 결제 진행 정보
 */
export const getPaymentProceed = async (contractId) => {
    try {
        const { data } = await apiClient.get(`/api/v1/contracts/${contractId}`)

        // 날짜 포맷팅: 년월일 모두 표시
        const formatPaymentDate = (nextPaymentDate, paymentDay, paymentType) => {
            if (nextPaymentDate) {
                // ISO 날짜 → "2026년 2월 14일"
                const date = new Date(nextPaymentDate)
                return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일`
            }

            // 정기 결제인데 nextPaymentDate가 없으면 paymentDay로 계산
            if (paymentDay && paymentType === 'RECURRING') {
                const today = new Date()
                const currentDay = today.getDate()

                let year = today.getFullYear()
                let month = today.getMonth()

                // 이번 달 결제일이 지났으면 다음 달
                if (currentDay >= paymentDay) {
                    month += 1
                    if (month > 11) {
                        month = 0
                        year += 1
                    }
                }

                return `${year}년 ${month + 1}월 ${paymentDay}일`
            }

            return ''
        }

        return {
            id: data.id,
            recipient: {
                name: data.landlordName ?? '',
                bankName: data.landlordBankName ?? '',
                accountNumber: data.landlordAccountNumber ?? '',
            },
            schedule: {
                type: data.paymentType === 'RECURRING' ? 'auto' : 'manual',
                paymentDate: formatPaymentDate(data.nextPaymentDate, data.paymentDay, data.paymentType),
            },
            amount: {
                rent: data.rentAmount ?? 0,
                managementFee: data.managementFee ?? 0,
                feeRate: 2.5,
            },
            benefits: {
                availablePoints: 0,
                appliedCoupon: null,
            },
        }
    } catch (err) {
        console.error('[API] getPaymentProceed 실패:', err)
        return { ...DUMMY_PAYMENT_PROCEED, id: contractId }
    }
}
