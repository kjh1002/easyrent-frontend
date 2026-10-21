import { useEffect, useState } from 'react'

import iconClose from '@img/home/x-close.svg'
import { Link } from 'react-router-dom'

import '../../styles/_common/Menu.css'

export default function Menu({ isOpen, onClose }) {
  const [isClosing, setIsClosing] = useState(false)
  const [shouldRender, setShouldRender] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true)
      setIsClosing(false)
    }
  }, [isOpen])

  const handleClose = () => {
    setIsClosing(true)
    setTimeout(() => {
      setShouldRender(false)
      onClose?.()
    }, 300)
  }

  if (!shouldRender) return null

  return (
    <>
      <div className={`menu-bg ${isClosing ? 'closing' : ''}`} onClick={handleClose}></div>
      <div className={`menu ${isClosing ? 'closing' : ''}`}>
        <div className='menu-inner'>
          <div className='menu-title'>
            <p className='title-text'>전체 메뉴</p>
            <img className='title-image' src={iconClose} alt="" onClick={handleClose} />
          </div>
          <div className='menu-content'>
          <div className='menu-container'>
            <div className='container-title'>
              <p className='title-text'>메인</p>
            </div>
            <div className='container-menuList'>
              <Link className='menuList-menu' to='/'>홈</Link>
              <Link className='menuList-menu' to='/pay'>페이</Link>
              <Link className='menuList-menu' to='/benefit'>혜택</Link>
              <Link className='menuList-menu' to='/my'>마이</Link>
            </div>
          </div>
          <div className='menu-container'>
            <div className='container-title'>
              <p className='title-text'>서비스</p>
            </div>
            <div className='container-menuList'>
              <Link className='menuList-menu' to='/benefit/coupon'>쿠폰</Link>
              <Link className='menuList-menu' to='/my/pay/history'>결제내역</Link>
              {/* [혜택 종료 2026-10] <Link className='menuList-menu' to='/benefit/invite'>친구초대</Link> */}
              <Link className='menuList-menu' to='/notice'>공지사항</Link>
            </div>
          </div>
          <div className='menu-container'>
            <div className='container-title'>
              <p className='title-text'>설정</p>
            </div>
            <div className='container-menuList'>
              <Link className='menuList-menu' to='/alarm/setting'>알림 설정</Link>
              <Link className='menuList-menu' to='/my/detail'>프로필 설정</Link>
              <Link className='menuList-menu' to='/my/counsel'>고객센터</Link>
              <Link className='menuList-menu' to='/policy'>약관 및 정책</Link>
            </div>
          </div>
          </div>
        </div>
      </div>
    </>
  )
}
