import React from 'react'

import '../../styles/invite/CodeInvite.css'

export default function CodeInvite({ code }) {
  const codeText = code

  const handleCopy = () => {
    navigator.clipboard.writeText(codeText)
  }

  return (
    <div className='invite-codeSection'>
      <p className='invite-codeTitle'>나의 초대 코드</p>
      <div className='invite-codeDisplay'>
        <p className='invite-codeText'>{codeText}</p>
        <p className='invite-codeDescription'>친구에게 이 코드를 알려주세요</p>
      </div>
      <button type='button' className='invite-codeCopyButton' onClick={handleCopy}>코드 복사하기</button>
    </div>
  )
}
