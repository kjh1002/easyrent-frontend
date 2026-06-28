import { useEffect, useState } from 'react'

import iconClose from '@img/moneyCalc/iconClose.svg'
import iconHouse from '@img/moneyCalc/iconHouse.svg'
import iconHouseActive from '@img/moneyCalc/iconHouseActive.svg'
import iconBuilding from '@img/moneyCalc/iconBuilding.svg'
import iconBuildingActive from '@img/moneyCalc/iconBuildingActive.svg'
import iconTool from '@img/moneyCalc/iconTool.svg'
import iconToolActive from '@img/moneyCalc/iconToolActive.svg'

import '../../styles/moneyCalc/LoadSheet.css'

const ICONS = {
  house: { base: iconHouse, active: iconHouseActive },
  building: { base: iconBuilding, active: iconBuildingActive },
  tool: { base: iconTool, active: iconToolActive },
}

/**
 * 월세/관리비 불러오기 시트. 여러 항목 선택 후 합계를 한 번에 적용.
 * @param {boolean} open
 * @param {string} title
 * @param {Array<{id, type, label, amount}>} items
 * @param {(totalAmount: number) => void} onConfirm  선택 합계 적용
 * @param {() => void} onClose
 */
export default function LoadSheet({ open, title, items, onConfirm, onClose }) {
  const [mounted, setMounted] = useState(false)
  const [visible, setVisible] = useState(false)
  const [selectedIds, setSelectedIds] = useState(() => new Set())

  // open → mounted 토글 + 닫힐 때 선택 초기화
  useEffect(() => {
    if (open) {
      setMounted(true)
      setSelectedIds(new Set())
    } else if (mounted) {
      setVisible(false)
      const t = setTimeout(() => setMounted(false), 300)
      return () => clearTimeout(t)
    }
  }, [open, mounted])

  useEffect(() => {
    if (!mounted || !open) return
    const id = requestAnimationFrame(() => setVisible(true))
    return () => cancelAnimationFrame(id)
  }, [mounted, open])

  if (!mounted) return null

  const toggle = (id) => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const selectedItems = items.filter((it) => selectedIds.has(it.id))
  const total = selectedItems.reduce((s, it) => s + (it.amount || 0), 0)
  const canConfirm = selectedItems.length > 0

  const handleConfirm = () => {
    if (!canConfirm) return
    onConfirm?.(total)
  }

  return (
    <div className={`loadSheet${visible ? ' open' : ''}`}>
      <div className='loadSheet-backdrop' onClick={onClose} />
      <div className='loadSheet-panel'>
        <div className='loadSheet-header'>
          <p className='loadSheet-title'>{title}</p>
          <button type='button' className='loadSheet-close' onClick={onClose}>
            <img src={iconClose} alt='닫기' />
          </button>
        </div>

        <div className='loadSheet-list'>
          {items.length === 0 ? (
            <p className='loadSheet-empty'>이전 입력 기록이 없어요</p>
          ) : (
            items.map((item) => {
              const icons = ICONS[item.type] || ICONS.house
              const isSelected = selectedIds.has(item.id)
              return (
                <button
                  key={item.id}
                  type='button'
                  className={`loadSheet-item${isSelected ? ' is-selected' : ''}`}
                  onClick={() => toggle(item.id)}
                  aria-pressed={isSelected}
                >
                  <span className='item-iconWrap'>
                    <img className='item-icon item-icon-base' src={icons.base} alt='' />
                    <img className='item-icon item-icon-active' src={icons.active} alt='' />
                  </span>
                  <span className='item-text'>
                    <span className='item-label'>{item.label}</span>
                    <span className='item-amount'>매월 {item.amount.toLocaleString()}원</span>
                  </span>
                </button>
              )
            })
          )}
        </div>

        {items.length > 0 && (
          <div className='loadSheet-footer'>
            <button
              type='button'
              className={`loadSheet-confirm${canConfirm ? ' is-active' : ''}`}
              onClick={handleConfirm}
              disabled={!canConfirm}
            >
              {canConfirm
                ? `${selectedItems.length}건 적용 · ${total.toLocaleString()}원`
                : '항목을 선택해주세요'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
