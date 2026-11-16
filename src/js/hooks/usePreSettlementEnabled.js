import { useEffect, useState } from 'react'
import { apiClient } from '../apis/httpClient'

// 서버 운영 스위치(app_settings.presettlement_enabled). 한 번만 조회해 화면들이 같이 쓴다.
let cached = null

const fetchEnabled = () => {
  cached ??= apiClient
    .get('/api/v1/public/home/features')
    .then((res) => !!res.data?.preSettlementEnabled)
    .catch(() => {
      cached = null // 다음 화면에서 다시 시도
      return false
    })
  return cached
}

/** 선정산이 켜져 있는지. 조회 전·실패 시에는 false — 꺼진 기능의 안내를 보여 주지 않는 쪽으로. */
export default function usePreSettlementEnabled() {
  const [enabled, setEnabled] = useState(false)
  useEffect(() => {
    let alive = true
    fetchEnabled().then((v) => alive && setEnabled(v))
    return () => {
      alive = false
    }
  }, [])
  return enabled
}
