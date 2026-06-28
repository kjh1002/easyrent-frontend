import React from 'react'

import home from '@img/navigationBar/home.svg'
import homeOn from '@img/navigationBar/homeOn.svg'
import pay from '@img/navigationBar/pay.svg'
import payOn from '@img/navigationBar/payOn.svg'
import gift from '@img/navigationBar/gift.svg'
import giftOn from '@img/navigationBar/giftOn.svg'
import my from '@img/navigationBar/my.svg'
import myOn from '@img/navigationBar/myOn.svg'
import '../../styles/_common/NavigationBar.css'

import { Link, useLocation } from 'react-router-dom'

export default function NavigationBar() {
  const location = useLocation();
  const isHome = location.pathname === '/'
  const isPay = location.pathname === '/pay'
  const isBenefit = location.pathname === '/benefit'
  const isMy = location.pathname === '/my'

  return (
    <nav className='navigationBar'>
      <Link className='navigationBar-item' to='/'>
        <div className='item-icon'>
          <img src={isHome ? homeOn : home} alt="" />
        </div>
        <span className={`item-label ${isHome ? 'on' : ''}`}>홈</span>
      </Link>
      <Link className='navigationBar-item' to='/pay'>
        <div className='item-icon'>
          <img src={isPay ? payOn : pay} alt="" />
        </div>
        <span className={`item-label ${isPay ? 'on' : ''}`}>페이</span>
      </Link>
      <Link className='navigationBar-item' to='/benefit'>
        <div className='item-icon'>
          <img src={isBenefit ? giftOn : gift} alt="" />
        </div>
        <span className={`item-label ${isBenefit ? 'on' : ''}`}>혜택</span>
      </Link>
      <Link className='navigationBar-item' to='/my'>
        <div className='item-icon'>
          <img src={isMy ? myOn : my} alt="" />
        </div>
        <span className={`item-label ${isMy ? 'on' : ''}`}>마이</span>
      </Link>
    </nav>
  )
}
