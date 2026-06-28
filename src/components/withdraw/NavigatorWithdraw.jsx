import iconCheckBlue from '@img/signUp/check-circle-blue.svg'
import iconCheck from '@img/signUp/check-circle.svg'

import '../../styles/withdraw/NavigatorWithdraw.css'

export default function NavigatorWithdraw({ isAgreed, onAgreeChange, onWithdraw, canWithdraw }) {
  return (
    <div className='withdraw-navigator'>
      <div className='navigator-select' onClick={() => onAgreeChange(!isAgreed)}>
        <p className='select-text'>안내사항을 모두 확인했으며, 회원 탈퇴에 동의합니다</p>
        <img className='select-icon' src={isAgreed ? iconCheckBlue : iconCheck} alt="" />
      </div>
      <div className='navigator-button'>
        <button className='button-cancel'>취소</button>
        <button
          className={`button-confirm${canWithdraw ? '' : ' disabled'}`}
          onClick={onWithdraw}
          disabled={!canWithdraw}
        >
          탈퇴하기
        </button>
      </div>
    </div>
  )
}
