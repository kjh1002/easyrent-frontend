import { useState, useEffect } from 'react'

import dotIcon from '@img/benefit/dotIcon.svg'
import { getPoints } from '../../js/apis/user/point'

import '../../styles/withdraw/FooterWithdraw.css'

export default function FooterWithdraw() {
  const [points, setPoints] = useState(0)

  useEffect(() => {
    const fetchPoints = async () => {
      // const data = await getPoints()
      // setPoints(data.totalPoints)

      setPoints(15000)
    }
    fetchPoints()
  }, [])

  return (
    <div className='withdraw-noticeSection'>
      <p className='withdraw-noticeTitle'>탈퇴 시 삭제되는 정보</p>
      <div className='withdraw-noticeList'>
        <div className='withdraw-notice'>
          <p className='withdraw-noticeText'>회원 정보 (이름, 이메일, 휴대폰 번호 등)</p>
        </div>
        <div className='withdraw-notice'>
          <p className='withdraw-noticeText'>월세 등록 정보 및 결제 내역</p>
        </div>
        <div className='withdraw-notice'>
          <p className='withdraw-noticeText'>보유 중인 포인트 (잔액: {points.toLocaleString()}P)</p>
        </div>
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
          <p className='withdraw-noticeText highlight'>탈퇴 시 모든 정보가 삭제되며 복구할 수 없습니다</p>
        </div>
      </div>
    </div>
  )
}
