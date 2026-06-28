import { useState, useEffect } from 'react'
import userIcon from '@img/my/userIcon.svg'
import arrowBlack from '@img/my/arrowBlack.svg'

import { Link } from 'react-router-dom'

import { getUserInfo } from '../../js/apis/user/info'
import { formatEmailDisplay } from '../../js/funtions/format/email'

import '../../styles/my/UserInfo.css'

export default function UserInfo() {
  const [userInfo, setUserInfo] = useState(null)

  useEffect(() => {
    const fetchUserInfo = async () => {
      const data = await getUserInfo()
      setUserInfo(data)
    }
    fetchUserInfo()
  }, [])

  if (!userInfo) return null

  return (
    <div className='my-info'>
      <div className='info-profile'>
        <img className='profile-image' src={userIcon} alt="" />
        <div className='profile-text'>
          <p className='text-name'>{userInfo.name?.trim() || '이름을 입력해주세요'}</p>
          <p className='text-email'>{formatEmailDisplay(userInfo.email)}</p>
        </div>
      </div>
      <Link className='info-detail' to='./detail'>
        <img className='detail-icon' src={arrowBlack} alt="" />
      </Link>
    </div>
  )
}
