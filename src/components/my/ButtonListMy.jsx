import React from 'react'

import arrowThin from '@img/my/arrowThin.svg'
import { Link, useNavigate } from 'react-router-dom'

import '../../styles/my/ButtonList.css'
import { logout } from '../../js/apis/auth'
import { setAccessToken, setRefreshToken } from '../../js/apis/httpClient'
import { clearMinFeeRateFromStorage } from '../../js/funtions/minFeeRate'

export default function ButtonListMy() {
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await logout()
    } catch (e) {
      // 서버 오류여도 로컬 토큰 정리 후 로그인 페이지로 이동
    } finally {
      setAccessToken(null)
      setRefreshToken(null)
      clearMinFeeRateFromStorage()
      navigate('/login', { replace: true })
    }
  }

  return (
    <>
      <div className='my-buttonList'>
        <div className='buttonList-button'>
          <p className='button-title'>결제 관리</p>
          <hr className='button-divider' />
          <Link className='button-container' to='/my/pay/history'>
            <p className='container-name'>결제 내역</p>
            <img className='container-icon' src={arrowThin} alt="" />
          </Link>
        </div>
        <div className='buttonList-button'>
          <p className='button-title'>서비스</p>
          <hr className='button-divider' />
          <Link className='button-container' to='/my/counsel'>
            <p className='container-name'>고객센터</p>
            <img className='container-icon' src={arrowThin} alt="" />
          </Link>
          <hr className='button-divider' />
          <Link className='button-container' to='/policy'>
            <p className='container-name'>약관 및 정책</p>
            <img className='container-icon' src={arrowThin} alt="" />
          </Link>
        </div>
        <div className='buttonList-button'>
          <p className='button-title'>설정</p>
          <hr className='button-divider' />
          <Link className='button-container' to='/alarm/setting'>
            <p className='container-name'>알림 설정</p>
            <img className='container-icon' src={arrowThin} alt="" />
          </Link>
        </div>
      </div>
      <div className='my-logout'>
        <p className='button-logout' onClick={handleLogout}>로그아웃</p>
      </div>
    </>

  )
}
