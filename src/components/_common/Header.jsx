import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

import alarm from '@img/header/alarm.svg'
import alarmOn from '@img/header/alarmOn.svg'
import iconMenu from '@img/header/iconMenu.svg'
import iconZette from '@img/header/iconZette.svg'

import '../../styles/_common/Header.css'
import { getAlarms } from '../../js/apis/user/alarm'
import Menu from './Menu'


export default function Header() {
  const location = useLocation()
  const isHome = location.pathname === '/'
  const [hasUnread, setHasUnread] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const checkUnreadAlarms = async () => {
      const alarms = await getAlarms()
      const unreadExists = alarms.some((alarm) => alarm.unread)
      setHasUnread(unreadExists)
    }
    checkUnreadAlarms()
  }, [location.pathname])

  return (
    <>
      <Menu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      <header className={`header${isHome ? ' header-shadow' : ''}`}>
        <div className='header-logo'>
          <img className='logo-image' src={iconZette} alt="" />
        </div>

        <div className='header-button'>
          <Link className='header-alarm' to={'/alarm'}>
            <img src={hasUnread ? alarmOn : alarm} alt='알림' className='alarm-icon' />
          </Link>
          {isHome && (
            <img className='header-menu' src={iconMenu} alt="" onClick={() => setIsMenuOpen(true)} />
          )}
        </div>
      </header>
    </>

  )
}
