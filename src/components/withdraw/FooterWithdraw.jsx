// [포인트 종료 2026-10] 포인트 잔액 안내 숨김
// import { useState, useEffect } from 'react'

import dotIcon from '@img/benefit/dotIcon.svg'
// import { getPoints } from '../../js/apis/user/point'

import '../../styles/withdraw/FooterWithdraw.css'

export default function FooterWithdraw() {
  // const [points, setPoints] = useState(0)

  // useEffect(() => {
  //   getPoints().then(data => setPoints(data.totalPoints))
  // }, [])

  return (
    <div className='withdraw-noticeSection'>
      <p className='withdraw-noticeTitle'>탈퇴 시 삭제되는 정보</p>
      <div className='withdraw-noticeList'>
        <div className='withdraw-notice'>
          <p className='withdraw-noticeText'>회원 정보 (이름, 이메일, 휴대폰 번호 등)</p>
        </div>
        <div className='withdraw-notice'>
          <p className='withdraw-noticeText'>월세 등록 정보</p>
        </div>
        {/* <div className='withdraw-notice'>
          <p className='withdraw-noticeText'>보유 중인 포인트 (잔액: {points.toLocaleString()}P)</p>
        </div> */}
        <div className='withdraw-notice'>
          <p className='withdraw-noticeText'>보유 중인 쿠폰</p>
        </div>
        <div className='withdraw-notice'>
          <p className='withdraw-noticeText'>서비스 이용 기록</p>
        </div>
      </div>
      <hr className='noticeSection-divider' />
      <p className='withdraw-noticeTitle'>탈퇴 전 확인해주세요</p>
      <div className='withdraw-noticeList'>
        <div className='withdraw-notice'>
          <img className='withdraw-noticeIcon' src={dotIcon} alt="" />
          <p className='withdraw-noticeText'>진행 중인 결제가 없는지 확인해주세요</p>
        </div>
        <div className='withdraw-notice'>
          <img className='withdraw-noticeIcon' src={dotIcon} alt="" />
          <p className='withdraw-noticeText'>동일 계정으로 재가입해도 기존 정보는 복구되지 않습니다</p>
        </div>
        <div className='withdraw-notice'>
          <img className='withdraw-noticeIcon' src={dotIcon} alt="" />
          <p className='withdraw-noticeText highlight'>탈퇴하면 계정을 다시 사용할 수 없으며, 회원 정보는 즉시 파기됩니다</p>
        </div>
        <div className='withdraw-notice'>
          <img className='withdraw-noticeIcon' src={dotIcon} alt="" />
          <p className='withdraw-noticeText'>결제·송금 기록은 관련 법령에 따라 5년간 보관한 뒤 파기됩니다</p>
        </div>
        <div className='withdraw-notice'>
          <img className='withdraw-noticeIcon' src={dotIcon} alt="" />
          <p className='withdraw-noticeText'>부정이용 방지를 위해 휴대폰 번호를 되돌릴 수 없게 변환한 값만 1년간 보관한 뒤 파기하며, 이 기간에는 같은 번호로 다른 소셜 계정 가입이 제한됩니다</p>
        </div>
      </div>
    </div>
  )
}
