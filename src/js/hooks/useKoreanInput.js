import { useState, useCallback, useEffect, useRef } from 'react'

/**
 * 한글 IME 조합 + 모바일(iOS Safari 등) 대응 훅.
 * - onChange에서 항상 value 반영 (모바일에서 compositionend 미발생 시에도 입력 유지)
 * - 조합 종료 시 NFC 정규화로 분리 자모(ㅎㅏ)를 완성형(하)으로 병합
 * - blur 시 조합 중이면 플래그 해제 + NFC 적용 (모바일 fallback)
 * - initialValue 동기화: "화면 값 === 마지막으로 부모에서 반영한 값"일 때만 적용 (사용자 입력 중 덮어쓰기 완전 방지)
 * @param {string} initialValue
 * @returns {{ value, setValue, onChange, onCompositionStart, onCompositionEnd, onBlur }}
 */
export function useKoreanInput(initialValue = '') {
  const [value, setValue] = useState(initialValue)
  const [isComposing, setIsComposing] = useState(false)
  const isComposingRef = useRef(false)
  const lastSyncedFromParentRef = useRef(initialValue)
  const valueRef = useRef(value)

  valueRef.current = value

  useEffect(() => {
    const valueMatchesLastSynced = valueRef.current === lastSyncedFromParentRef.current
    if (valueMatchesLastSynced && !isComposingRef.current) {
      setValue(initialValue)
      lastSyncedFromParentRef.current = initialValue
    }
  }, [initialValue])

  const handleChange = useCallback((e) => {
    setValue(e.target.value)
  }, [])

  const setValueAndSyncRef = useCallback((v) => {
    setValue((prev) => {
      const next = typeof v === 'function' ? v(prev) : v
      lastSyncedFromParentRef.current = next
      return next
    })
  }, [])

  const handleComposition = useCallback((e) => {
    const composing = e.type === 'compositionstart'
    isComposingRef.current = composing
    setIsComposing(composing)
  }, [])

  const handleBlur = useCallback((e) => {
    if (isComposing) {
      const raw = e.target?.value
      isComposingRef.current = false
      setIsComposing(false)
      setValue(raw != null ? raw.normalize('NFC') : (v) => v.normalize('NFC'))
    }
  }, [isComposing])

  useEffect(() => {
    if (!isComposing) {
      setValue((v) => v.normalize('NFC'))
    }
  }, [isComposing])

  return {
    value,
    setValue: setValueAndSyncRef,
    onChange: handleChange,
    onCompositionStart: handleComposition,
    onCompositionEnd: handleComposition,
    onBlur: handleBlur,
  }
}
