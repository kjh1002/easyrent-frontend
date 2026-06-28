import '../../styles/withdraw/SelectWithdraw.css'

const REASONS = [
  '서비스를 더 이상 이용하지 않고 싶어요',
  '다른 서비스가 더 좋아요',
  '개인정보가 걱정돼요',
  '사용이 불편해요',
  '기타',
]

export default function SelectWithdraw({ selectedReason, onSelectReason }) {
  return (
    <div className='withdraw-select'>
      <p className='select-title'>탈퇴 사유를 알려주세요</p>

      <div className='select-selectList'>
        <p className='selectList-title'>탈퇴 사유 선택</p>
        {REASONS.map((reason, index) => (
          <div
            key={index}
            className={`selectList-container${selectedReason === reason ? ' active' : ''}`}
            onClick={() => onSelectReason(reason)}
          >
            <p className='container-text'>{reason}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
