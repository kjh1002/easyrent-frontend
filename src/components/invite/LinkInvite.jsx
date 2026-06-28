import React from 'react'

import brand from '@brand'

import '../../styles/invite/LinkInvite.css'

export default function LinkInvite({ link }) {
  const linkText = link

  const handleCopy = () => {
    navigator.clipboard.writeText(linkText)
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${brand.name} 친구 초대`,
          text: `${brand.name}에 가입하고 혜택 받아보세요!`,
          url: linkText,
        })
        return
      } catch (e) {
        if (e?.name === 'AbortError') return
      }
    }
    navigator.clipboard.writeText(linkText)
  }

  return (
    <div className='invite-linkSection'>
      <p className='invite-linkTitle'>초대 링크 공유</p>
      <div className='invite-linkDisplay'>
        <span className='invite-linkText'>{linkText}</span>
        <button type='button' className='invite-linkCopyButton' onClick={handleCopy}>복사</button>
      </div>
      <button type='button' className='invite-shareButton' onClick={handleShare}>공유하기</button>
    </div>
  )
}
