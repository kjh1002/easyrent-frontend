import '../../styles/_common/Skeleton.css'

/**
 * 스켈레톤 블록 프리미티브
 * - variant: 'text' | 'rect' | 'circle'
 * - width / height: CSS 길이 문자열(vw, px, %) — 생략 시 각 섹션 CSS 클래스가 크기 결정
 * - 색/애니메이션은 Skeleton.css 의 .skeleton 이 담당 (prefers-reduced-motion 대응)
 */
export default function Skeleton({ variant = 'rect', width, height, className = '', style }) {
  return (
    <span
      aria-hidden='true'
      className={`skeleton skeleton-${variant} ${className}`.trim()}
      style={{ ...(width ? { width } : {}), ...(height ? { height } : {}), ...style }}
    />
  )
}

/**
 * 로딩 중인 섹션을 감싸는 컨테이너.
 * 스크린리더에는 "불러오는 중" 상태 하나만 노출하고 내부 블록은 숨긴다.
 */
export function SkeletonGroup({ className = '', children, label = '불러오는 중' }) {
  return (
    <div className={className} role='status' aria-busy='true' aria-label={label}>
      {children}
    </div>
  )
}
