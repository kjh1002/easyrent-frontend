import { useEffect, useState } from 'react'
import { apiClient } from '../apis/httpClient'

// 서버 운영 스위치(app_settings.presettlement_enabled). 한 번만 조회해 화면들이 같이 쓴다.
const OFF = { enabled: false, earliestDueDate: null }
let cached = null

const fetchFeatures = () => {
  cached ??= apiClient
    .get('/api/v1/public/home/features')
    .then((res) => ({
      enabled: !!res.data?.preSettlementEnabled,
      earliestDueDate: res.data?.earliestDueDate ?? null, // 'YYYY-MM-DD' — 지금 고를 수 있는 가장 이른 납부일
    }))
    .catch(() => {
      cached = null // 다음 화면에서 다시 시도
      return OFF
    })
  return cached
}

/** 선정산 스위치와 가장 이른 납부일. 조회 전·실패 시에는 꺼진 것으로 본다. */
export function usePreSettlementFeatures() {
  const [features, setFeatures] = useState(OFF)
  useEffect(() => {
    let alive = true
    fetchFeatures().then((v) => alive && setFeatures(v))
    return () => {
      alive = false
    }
  }, [])
  return features
}

/** 선정산이 켜져 있는지 — 꺼진 기능의 안내를 보여 주지 않는 데 쓴다. */
export default function usePreSettlementEnabled() {
  return usePreSettlementFeatures().enabled
}
