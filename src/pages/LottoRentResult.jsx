import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import ResultLottoRent from '../components/lottoRent/ResultLottoRent'

export default function LottoRentResult() {
  const navigate = useNavigate()
  const location = useLocation()
  const result = location.state?.result ?? null

  // 결과 데이터 없이 직접 진입(새로고침/링크) 시 인트로로 돌려보냄
  useEffect(() => {
    if (!result) navigate('/lottorent', { replace: true })
  }, [result, navigate])

  if (!result) return null

  return (
    <ResultLottoRent
      result={result}
      onBack={() => navigate('/')}
      onRegenerate={() => navigate('/lottorent', { state: { autoGenerate: true }, replace: true })}
    />
  )
}
