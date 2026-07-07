import { useState, useMemo } from 'react'

import iconBack from '@img/signUp/iconBack.svg'
import { formatNumberWithComma } from '../../js/funtions/format/currency'
import LoadSheet from './LoadSheet'
import DeleteModal from './DeleteModal'
import ToastFail from '../_common/ToastFail'
import { getLoadCandidates, saveRecord } from '../../js/apis/moneyCalc/moneyCalc'
import { getAliasKorean } from '../../js/apis/contracts/contracts'

import '../../styles/_common/HeaderSimple.css'
import '../../styles/moneyCalc/MainMoneyCalc.css'

const EXPENSE_ITEMS = [
  { key: 'rent', label: '월세', loadable: true },
  { key: 'maintenance', label: '관리비', loadable: true },
  { key: 'transport', label: '교통비', loadable: false },
  { key: 'savings', label: '적금/청약', loadable: false },
  { key: 'food', label: '식비', loadable: false },
  { key: 'insurance', label: '보험', loadable: false },
  { key: 'communication', label: '통신비', loadable: false },
  { key: 'subscription', label: '구독료', loadable: false },
]

const parseAmount = (v) => parseInt(String(v || '').replace(/,/g, ''), 10) || 0

const currentYearMonth = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
}

// initialValues(report 응답)에서 항목별 금액(Number)을 천 단위 콤마 문자열로 변환해 초기값으로 사용
const buildInitial = (initialValues) =>
  Object.fromEntries(
    EXPENSE_ITEMS.map((item) => {
      const raw = initialValues?.[item.key]
      const num = typeof raw === 'number' ? raw : parseInt(String(raw ?? '').replace(/,/g, ''), 10)
      return [item.key, num && num > 0 ? num.toLocaleString() : '']
    }),
  )

export default function MainMoneyCalc({ salary, initialValues, onBack, onSave, onDelete }) {
  const [values, setValues] = useState(() => buildInitial(initialValues))
  const [loadTarget, setLoadTarget] = useState(null)
  const [loadItems, setLoadItems] = useState([])
  const [loadLoading, setLoadLoading] = useState(false)
  const [candidatesCache, setCandidatesCache] = useState({}) // { rent: [...], maintenance: [...] }
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const [failTrigger, setFailTrigger] = useState(0)

  const totalExpense = useMemo(() => {
    return Object.values(values).reduce((sum, v) => {
      const num = parseInt(String(v).replace(/,/g, ''), 10) || 0
      return sum + num
    }, 0)
  }, [values])

  const handleChange = (key, raw) => {
    setValues((prev) => ({ ...prev, [key]: formatNumberWithComma(raw) }))
  }

  // 별칭 카테고리(home/store/etc) → 아이콘 타입. 관리비 후보는 도구 아이콘으로 통일.
  const ALIAS_ICON = { home: 'house', store: 'building', etc: 'house' }
  const mapCandidates = (key, raw) =>
    raw.map((c) => ({
      id: c.contractId,
      type: key === 'maintenance' ? 'tool' : ALIAS_ICON[c.type] || 'house',
      label: getAliasKorean(c.label),
      amount: c.amount,
    }))

  const handleOpenLoad = async (key) => {
    setLoadTarget(key)
    if (candidatesCache[key]) {
      setLoadItems(candidatesCache[key])
      return
    }
    setLoadLoading(true)
    try {
      const data = await getLoadCandidates(key)
      const mapped = mapCandidates(key, data)
      setCandidatesCache((prev) => ({ ...prev, [key]: mapped }))
      setLoadItems(mapped)
    } catch {
      setLoadItems([])
    } finally {
      setLoadLoading(false)
    }
  }

  const handleCloseLoad = () => {
    setLoadTarget(null)
  }

  /** 다중 선택의 합계를 입력칸에 채움 */
  const handleConfirmLoad = (totalAmount) => {
    if (loadTarget) {
      setValues((prev) => ({
        ...prev,
        [loadTarget]: totalAmount.toLocaleString(),
      }))
    }
    setLoadTarget(null)
  }

  const handleSave = async () => {
    if (saving) return
    setSaving(true)
    try {
      const body = {
        yearMonth: currentYearMonth(),
        salary: Number(salary) || 0,
        rent: parseAmount(values.rent),
        maintenance: parseAmount(values.maintenance),
        transport: parseAmount(values.transport),
        food: parseAmount(values.food),
        insurance: parseAmount(values.insurance),
        communication: parseAmount(values.communication),
        subscription: parseAmount(values.subscription),
        savings: parseAmount(values.savings),
      }
      const report = await saveRecord(body)
      onSave?.(report)
    } catch (e) {
      setFailTrigger((prev) => prev + 1)
    } finally {
      setSaving(false)
    }
  }

  const handleDeleteCancel = () => {
    setDeleteOpen(false)
  }

  const handleDeleteConfirm = () => {
    // 입력값 전부 초기화
    setValues(Object.fromEntries(EXPENSE_ITEMS.map((item) => [item.key, ''])))
    setDeleteOpen(false)
    onDelete?.()
  }

  const formattedSalary = salary ? `${Number(salary).toLocaleString()}원` : '0원'

  return (
    <div className='moneyCalcMain'>
      <header className='headerSimple'>
        <button className='headerSimple-back' onClick={onBack}>
          <img className='back-image' src={iconBack} alt='뒤로가기' />
        </button>
        <div className='headerSimple-title'>
          <span className='title-text'>내 돈 계산기</span>
        </div>
        <button
          className='headerSimple-readAll'
          style={{ color: '#474747' }}
          onClick={() => setDeleteOpen(true)}
        >
          삭제
        </button>
      </header>

      <div className='moneyCalcMain-fixed'>
        <div className='moneyCalcMain-salaryStrip'>
          <p className='salaryStrip-label'>이번 달 월급</p>
          <p className='salaryStrip-value'>{formattedSalary}</p>
        </div>

        <div className='moneyCalcMain-summary'>
          <p className='summary-question'>숨만 쉬어도 나가는 돈은?</p>
          <p className='summary-total'>총 {totalExpense.toLocaleString()}원</p>
        </div>

        <div className='moneyCalcMain-divider' />
      </div>

      <div className='moneyCalcMain-list'>
        {EXPENSE_ITEMS.map((item) => {
          const value = values[item.key]
          const hasValue = Boolean(value)
          return (
            <div className='list-row' key={item.key}>
              <p className='row-label'>{item.label}</p>
              <div className='row-right'>
                <label className='row-amount'>
                  <input
                    className={`amount-input${hasValue ? ' has-value' : ''}`}
                    type='text'
                    inputMode='numeric'
                    placeholder='0'
                    value={value}
                    size={Math.max(1, (value || '0').length)}
                    onChange={(e) => handleChange(item.key, e.target.value)}
                  />
                  <span className='amount-unit'>원</span>
                </label>
                {item.loadable && (
                  <button
                    type='button'
                    className='row-load'
                    onClick={() => handleOpenLoad(item.key)}
                  >
                    불러오기
                  </button>
                )}
              </div>
            </div>
          )
        })}
      </div>

      <div className='moneyCalcMain-footer'>
        <button className='moneyCalcMain-save' onClick={handleSave} disabled={saving}>
          {saving ? '저장 중...' : '저장하기'}
        </button>
      </div>

      <LoadSheet
        open={Boolean(loadTarget)}
        title={loadTarget ? `${EXPENSE_ITEMS.find((i) => i.key === loadTarget)?.label} 정보 불러오기` : ''}
        items={loadLoading ? [] : loadItems}
        onConfirm={handleConfirmLoad}
        onClose={handleCloseLoad}
      />

      <DeleteModal
        open={deleteOpen}
        onCancel={handleDeleteCancel}
        onConfirm={handleDeleteConfirm}
      />

      <ToastFail trigger={failTrigger} text={'저장에 실패했어요. 다시 시도해 주세요.'} />
    </div>
  )
}
