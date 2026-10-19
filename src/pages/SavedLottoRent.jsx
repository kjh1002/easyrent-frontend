import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import iconBack from '@img/signUp/iconBack.svg'
import iconBillCheck from '@img/lottoRent/iconBillCheck.svg'

import SavedRoundCard from '../components/lottoRent/SavedRoundCard'
import SavedRoundCardSkeleton from '../components/lottoRent/SavedRoundCardSkeleton'
import {
  getSavedRounds,
  toggleLineLikeBatch as apiToggleLineLikeBatch,
} from '../js/apis/lottoRent/lottoRent'

import '../styles/_common/HeaderSimple.css'
import '../styles/lottoRent/SavedLottoRent.css'
import ErrorState from '../components/_common/ErrorState'

const SKELETON_ROWS = 2

const formatDateTimeLabel = (iso) => {
  // 'YYYY-MM-DDTHH:mm:ss(.SSS)' → 'YYYY.MM.DD HH:mm'
  if (!iso) return ''
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(iso)
  return m ? `${m[1]}.${m[2]}.${m[3]} ${m[4]}:${m[5]}` : iso
}

const toRoundView = (round) => ({
  id: round.id,
  dateTimeLabel: formatDateTimeLabel(round.generatedAt),
  lines: round.lines.map((line) => ({
    id: line.id,
    numbers: line.numbers,
    bonus: line.bonus,
    liked: line.liked,
  })),
})

export default function SavedLottoRent() {
  const navigate = useNavigate()
  const [rounds, setRounds] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)
    getSavedRounds()
      .then((data) => {
        if (cancelled) return
        setRounds(data.map(toRoundView))
      })
      .catch((e) => {
        if (cancelled) return
        setError(e)
      })
      .finally(() => {
        if (cancelled) return
        setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [attempt])

  // handleBack에서 이미 서버 반영을 마쳤는지 표시 (언마운트 폴백의 중복 PATCH 방지)
  const persistedRef = useRef(false)

  // 뒤로가기 시: 좋아요 해제된 줄을 서버에 먼저 반영(await)한 뒤 이동.
  // 언마운트 cleanup의 fire-and-forget에 맡기면, 이전(결과) 화면이 재마운트되며
  // getSavedRounds()로 다시 읽을 때 해제 반영 전 stale 상태를 읽는 race가 발생함.
  const handleBack = async () => {
    const updates = []
    for (const round of rounds) {
      for (const line of round.lines) {
        if (!line.liked) updates.push({ lineId: line.id, liked: false })
      }
    }
    if (updates.length > 0) {
      persistedRef.current = true
      try {
        await apiToggleLineLikeBatch(updates)
      } catch {
        // 실패해도 뒤로가기는 진행 — 다음 진입 시 서버 상태가 권위
      }
    }
    navigate(-1)
  }

  const toggleLineLike = (roundId, lineId) => {
    setRounds((prev) =>
      prev.map((round) => {
        if (round.id !== roundId) return round
        return {
          ...round,
          lines: round.lines.map((line) =>
            line.id === lineId ? { ...line, liked: !line.liked } : line,
          ),
        }
      }),
    )
  }

  // 최신 rounds를 unmount 시점에 읽기 위한 ref
  const roundsRef = useRef(rounds)
  useEffect(() => {
    roundsRef.current = rounds
  }, [rounds])

  // 뒤로가기 버튼이 아닌 경로(브라우저/하드웨어 back 등)로 떠날 때의 폴백 동기화
  useEffect(() => {
    return () => {
      if (persistedRef.current) return
      const updates = []
      for (const round of roundsRef.current) {
        for (const line of round.lines) {
          if (!line.liked) updates.push({ lineId: line.id, liked: false })
        }
      }
      if (updates.length === 0) return
      apiToggleLineLikeBatch(updates).catch(() => {
        // 실패해도 페이지를 떠난 뒤라 사용자에게 알릴 수 없음 — 다음 진입 시 서버 상태가 권위
      })
    }
  }, [])

  const isEmpty = !loading && !error && rounds.length === 0

  return (
    <>
      <header className='headerSimple'>
        <button className='headerSimple-back' onClick={handleBack}>
          <img className='back-image' src={iconBack} alt='뒤로가기' />
        </button>
        <div className='headerSimple-title'>
          <span className='title-text'>저장한 번호</span>
        </div>
      </header>

      <div className='savedLottoRent'>
        {loading && (
          <ul className='savedLottoRent-list'>
            {Array.from({ length: SKELETON_ROWS }, (_, index) => (
              <li key={index}>
                <SavedRoundCardSkeleton />
              </li>
            ))}
          </ul>
        )}

        {error && <ErrorState onAction={() => setAttempt((n) => n + 1)} />}

        {isEmpty && (
          <div className='savedLottoRent-empty'>
            <div className='empty-inner'>
              <div className='empty-iconCircle'>
                <img src={iconBillCheck} alt='' className='empty-icon' />
              </div>
              <div className='empty-text'>
                <p className='empty-title'>저장한 번호가 없어요</p>
                <p className='empty-subtitle'>번호 생성 후 하트를 눌러 저장해보세요</p>
              </div>
            </div>
          </div>
        )}

        {!loading && !error && rounds.length > 0 && (
          <ul className='savedLottoRent-list'>
            {rounds.map((round) => (
              <li key={round.id}>
                <SavedRoundCard round={round} onToggleLine={toggleLineLike} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  )
}
