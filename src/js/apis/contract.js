/* contract api - 저수준 API 래퍼 */
import { apiClient } from './httpClient';

/**
 * propertyAddress에서 상세주소를 분리하여 { main, detail } 반환
 * - propertyAddressDetail이 있으면 propertyAddress에서 해당 부분 제거
 * - 없으면 ", " 기준으로 분리 시도
 */
const splitAddress = (propertyAddress, propertyAddressDetail) => {
    const full = propertyAddress || '';
    const detail = propertyAddressDetail || '';
    if (detail && full.includes(detail)) {
        const main = full.replace(`, ${detail}`, '').replace(detail, '').trim();
        return { main: main || full, detail };
    }
    // propertyAddressDetail이 비어있으면 ", " 기준으로 분리 시도
    const commaIdx = full.indexOf('), ');
    if (commaIdx !== -1) {
        return { main: full.slice(0, commaIdx + 1), detail: full.slice(commaIdx + 3) };
    }
    return { main: full, detail: '' };
};

/**
 * 계약 생성
 */
export const createContract = async (data) => {
    const response = await apiClient.post('/api/v1/contracts', data);
    return response.data;
};

/**
 * 계약 수정
 */
export const updateContract = async (id, data) => {
    const response = await apiClient.patch(`/api/v1/contracts/${id}`, data);
    return response.data;
};

/**
 * 계약서 업로드 URL 발급 (Presigned URL)
 */
export const getUploadUrl = async (fileName) => {
    const params = fileName ? { fileName } : {};
    const response = await apiClient.post('/api/v1/contracts/upload-url', null, { params });
    return response.data;
};

/**
 * 계약서/연장서/사업자등록증 파일 보기 URL 조회 (Presigned URL)
 * @param {string|number} id - 계약 ID
 * @param {string} [type='lease'] - lease | extension | business
 */
export const getContractFileUrl = async (id, type = 'lease') => {
    const response = await apiClient.get(`/api/v1/contracts/${id}/file-url`, {
        params: { type },
    });
    return response.data;
};

/**
 * 계약 결제 정보 조회 (PayInfo 페이지용)
 */
export const getContractPayInfo = async (id) => {
    const response = await apiClient.get(`/api/v1/contracts/${id}`);
    const data = response.data;

    const { main: mainAddress, detail: detailAddress } = splitAddress(data.propertyAddress, data.propertyAddressDetail);

    // Removed frontend formatNextDate since backend now handles display logic

    return {
        id: data.id,
        status: data.status,
        transferFailed: !!data.transferFailed,
        cancelRequiredPaymentId: data.cancelRequiredPaymentId ?? null,
        paymentType: data.paymentType,
        address: mainAddress,
        addressDetail: detailAddress,
        landlordName: data.landlordName || '',
        bankName: data.landlordBankName || '',
        accountNumber: data.landlordAccountNumber || '',
        accountAlias: data.tenantName || '',
        paymentDateLabel: data.paymentDateLabel,
        paymentDateDisplay: data.paymentDateDisplay,
        nextPaymentDate: data.nextPaymentDate,
        monthlyRent: Number(data.rentAmount) || 0,
        managementFee: Number(data.managementFee) || 0,
        paymentDay: data.paymentDay || 1,
    };
};

/**
 * 계약 상세 정보 조회 (PayDetail 페이지용)
 */
export const getContractDetail = async (id) => {
    const response = await apiClient.get(`/api/v1/contracts/${id}`);
    const data = response.data;

    // Backend handles display date format now

    return {
        id: data.id,
        status: data.status,
        transferFailed: !!data.transferFailed,
        cancelRequiredPaymentId: data.cancelRequiredPaymentId ?? null,
        paymentType: data.paymentType,
        address: splitAddress(data.propertyAddress, data.propertyAddressDetail).main,
        addressDetail: splitAddress(data.propertyAddress, data.propertyAddressDetail).detail,
        paymentDay: data.paymentDay ?? 1,
        paymentDateLabel: data.paymentDateLabel,
        paymentDateDisplay: (() => {
            if (!data.paymentDateDisplay) return '';
            const d = new Date(data.paymentDateDisplay);
            return `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일`;
        })(),
        nextPaymentDate: data.nextPaymentDate,
        landlordName: data.landlordName || '',
        bankName: data.landlordBankName || '',
        accountNumber: data.landlordAccountNumber || '',
        accountAlias: data.landlordDepositorName || '',
        monthlyRent: Number(data.rentAmount) || 0,
        managementFee: Number(data.managementFee) || 0,
    };
};
