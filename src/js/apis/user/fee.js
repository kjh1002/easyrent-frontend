/* user fee api - 실제 백엔드 연동 */
import { apiClient } from '../httpClient';

/**
 * 유저 수수료 조회
 * - TODO: 백엔드에 수수료 조회 API 추가 필요
 * - 현재는 기본 수수료 2.5% 반환
 */
export const getUserFee = async () => {
    console.log("get user fee");

    // 백엔드에 수수료 API가 추가되면 아래 주석 해제
    // const response = await apiClient.get('/api/v1/users/me/fee');
    // return response.data;

    // 임시: 기본 수수료 반환
    return {
        feeRate: 2.5,
    };
};
