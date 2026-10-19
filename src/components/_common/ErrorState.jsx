import '../../styles/_common/ErrorState.css'

/** 데이터 조회 실패/렌더 오류 공통 안내. 재조회 로직이 없으면 새로고침으로 다시 시도한다. */
export default function ErrorState({
  text = '정보를 불러오지 못했어요.',
  subtext = '잠시 후 다시 시도해 주세요.',
  onAction = () => window.location.reload(),
  children,
}) {
  return (
    <div className='errorState' role='alert'>
      <p className='errorState-text'>{text}</p>
      <p className='errorState-subtext'>{subtext}</p>
      <button type='button' className='errorState-action' onClick={onAction}>
        다시 시도
      </button>
      {children}
    </div>
  )
}
