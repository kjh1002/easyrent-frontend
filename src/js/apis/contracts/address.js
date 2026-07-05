/* 주소 검색 API - Juso 도로명주소 API */

const JUSO_API_URL = 'https://business.juso.go.kr/addrlink/addrLinkApi.do'
const CONFM_KEY = import.meta.env.VITE_JUSO_API_KEY

/**
 * 주소 검색 (Juso API)
 * @param {string} keyword - 검색어 (동명, 읍, 면 등)
 * @returns {Promise<Array<{ id: string, title: string, name: string }>>} 검색 결과
 */
export const searchAddress = async (keyword) => {
  // 빈 검색어는 빈 배열 반환
  if (!keyword || keyword.trim() === '') {
    return []
  }

  // API 키가 없으면 요청을 보내지 않고 빈 결과 반환 (키는 코드에 하드코딩하지 않음)
  if (!CONFM_KEY) {
    if (import.meta.env.DEV) {
      console.warn('[address] VITE_JUSO_API_KEY 가 설정되지 않아 주소 검색을 사용할 수 없습니다.')
    }
    return []
  }

  try {
    const params = new URLSearchParams({
      confmKey: CONFM_KEY,
      currentPage: '1',
      countPerPage: '20',
      keyword: keyword.trim(),
      resultType: 'json'
    })

    const response = await fetch(`${JUSO_API_URL}?${params}`)

    if (!response.ok) {
      return []
    }

    const data = await response.json()

    // 에러 응답 체크 (errorCode가 "0"이 아닌 경우만 에러)
    if (data.results?.common?.errorCode && data.results.common.errorCode !== "0") {
      return []
    }

    // 결과가 없는 경우
    if (!data.results?.juso || data.results.juso.length === 0) {
      return []
    }

    // 결과 변환
    const results = data.results.juso.map((item, index) => ({
      id: `${item.admCd}-${item.rnMgtSn}-${index}`,
      title: item.roadAddr || item.roadAddrPart1 || '', // 도로명주소
      name: item.jibunAddr || '', // 지번주소
      zipCode: item.zipNo || '',
      buildingName: item.bdNm || ''
    }))

    return results
  } catch {
    return []
  }
}
