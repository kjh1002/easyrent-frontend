/**
 * 여유 자금 흐름 (월별 available 부드러운 라인 차트)
 * 피그마 디자인: 옅은 파란 곡선 + 그라데이션 영역. 데이터는 최대 6개월의 available 값을 시간 순으로.
 * @param {{ records: Array<{ yearMonth: string, available: number }>, currentYearMonth?: string }} props
 */
import Skeleton from '../_common/Skeleton'
import '../../styles/moneyCalc/MoneyFlowChart.css'

// 데이터 포인트들을 부드러운 베지에 곡선 path 로 변환 (Catmull-Rom → Cubic Bezier 근사)
const buildSmoothPath = (points) => {
  if (points.length === 0) return ''
  if (points.length === 1) {
    const [{ x, y }] = points
    return `M ${x} ${y}`
  }
  const T = 0.2 // tension — 작을수록 부드러움
  const seg = (p0, p1, p2, p3) => {
    const cp1x = p1.x + (p2.x - p0.x) * T
    const cp1y = p1.y + (p2.y - p0.y) * T
    const cp2x = p2.x - (p3.x - p1.x) * T
    const cp2y = p2.y - (p3.y - p1.y) * T
    return `C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`
  }

  let d = `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i]
    const p1 = points[i]
    const p2 = points[i + 1]
    const p3 = points[i + 2] ?? p2
    d += ` ${seg(p0, p1, p2, p3)}`
  }
  return d
}

export default function MoneyFlowChart({ records, currentYearMonth, loading = false }) {
  // 월별 기록 로딩 중: svg 와 같은 크기의 블록 (빈 상태 문구가 먼저 깜빡이지 않도록)
  if (loading) {
    return (
      <div className='moneyFlowChart'>
        <Skeleton className='moneyFlowChart-skeleton' />
      </div>
    )
  }

  if (!records || records.length === 0) {
    return <p className='moneyFlowChart-empty'>아직 기록이 없어요</p>
  }

  // 오래된 → 최신 순, 최대 6개
  const sorted = [...records].sort((a, b) => a.yearMonth.localeCompare(b.yearMonth))
  const data = sorted.slice(-3)

  // 단일 포인트라도 곡선이 그려지도록 좌우 보조점 추가
  const W = 100
  const H = 40
  const padX = 4
  const padY = 6
  const max = Math.max(1, ...data.map((d) => Math.max(0, d.available)))
  const usableW = W - padX * 2
  const usableH = H - padY * 2

  // 1개월치만 있으면 좌→우 양 끝에 동일 y로 두 점을 둬서 수평 직선으로 표시.
  // 2개월 이상이면 등간격 배치.
  let points
  if (data.length === 1) {
    const ratio = Math.max(0, data[0].available) / max
    const y = padY + (1 - ratio) * usableH
    points = [
      { x: padX, y, yearMonth: data[0].yearMonth },
      { x: W - padX, y, yearMonth: data[0].yearMonth },
    ]
  } else {
    points = data.map((d, i) => {
      const x = padX + (i / (data.length - 1)) * usableW
      const ratio = Math.max(0, d.available) / max
      const y = padY + (1 - ratio) * usableH
      return { x, y, yearMonth: d.yearMonth }
    })
  }

  const linePath = buildSmoothPath(points)
  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x.toFixed(2)} ${H} L ${points[0].x.toFixed(2)} ${H} Z`
      : ''

  // 현재 월 점: 1개월치이면 수평선 중앙에 표시
  let currentPoint = null
  if (currentYearMonth) {
    if (data.length === 1 && data[0].yearMonth === currentYearMonth) {
      currentPoint = { x: W / 2, y: points[0].y }
    } else {
      currentPoint = points.find((p) => p.yearMonth === currentYearMonth) ?? null
    }
  }

  return (
    <div className='moneyFlowChart'>
      <svg
        className='moneyFlowChart-svg'
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio='none'
        aria-hidden='true'
      >
        <defs>
          <linearGradient id='moneyFlowChart-fill' x1='0' y1='0' x2='0' y2='1'>
            <stop offset='0%' className='moneyFlowChart-fillStop-top' />
            <stop offset='100%' className='moneyFlowChart-fillStop-bottom' />
          </linearGradient>
        </defs>
        <path d={areaPath} className='moneyFlowChart-area' />
        <path d={linePath} className='moneyFlowChart-line' />
        {currentPoint && (
          <circle
            cx={currentPoint.x}
            cy={currentPoint.y}
            r={1.6}
            className='moneyFlowChart-dot'
          />
        )}
      </svg>
    </div>
  )
}
