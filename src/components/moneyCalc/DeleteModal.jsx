import { useEffect, useState } from 'react'

import iconWarn from '@img/moneyCalc/iconCheckCircle.svg'

import '../../styles/moneyCalc/DeleteModal.css'

export default function DeleteModal({ open, onCancel, onConfirm }) {
  const [mounted, setMounted] = useState(false)
  const [visible, setVisible] = useState(false)

  // open prop → mounted 토글 (닫힐 때는 트랜지션 끝난 후 언마운트)
  useEffect(() => {
    if (open) {
      setMounted(true)
    } else if (mounted) {
      setVisible(false)
      const t = setTimeout(() => setMounted(false), 200)
      return () => clearTimeout(t)
    }
  }, [open, mounted])

  // mounted=true 첫 페인트 이후 한 프레임 더 양보해 visible=true → 페이드/스케일 트랜지션 보장
  useEffect(() => {
    if (!mounted || !open) return
    const id = requestAnimationFrame(() => setVisible(true))
    return () => cancelAnimationFrame(id)
  }, [mounted, open])

  if (!mounted) return null

  return (
    <div className={`deleteModal${visible ? ' open' : ''}`}>
      <div className='deleteModal-backdrop' onClick={onCancel} />
      <div className='deleteModal-panel' role='dialog' aria-modal='true'>
        <div className='deleteModal-head'>
          <img className='head-icon' src={iconWarn} alt='' />
          <p className='head-title'>모든 기록을 삭제할까요?</p>
        </div>
        <p className='deleteModal-desc'>
          지금까지 작성한 모든 월급 및 지출 내역, 그리고 리포트가{'\n'}
          <strong>완전히 삭제되며 복구할 수 없습니다.</strong>
        </p>
        <div className='deleteModal-actions'>
          <button type='button' className='action-cancel' onClick={onCancel}>
            취소
          </button>
          <button type='button' className='action-confirm' onClick={onConfirm}>
            삭제
          </button>
        </div>
      </div>
    </div>
  )
}
