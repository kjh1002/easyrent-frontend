import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

import iconBack from '@img/signUp/iconBack.svg'

import Skeleton from '../components/_common/Skeleton'
import LottoLinesCard from '../components/lottoRent/LottoLinesCard'
import LottoLinesCardSkeleton from '../components/lottoRent/LottoLinesCardSkeleton'
import {
  getRoundsByDate,
  toggleLineLike as apiToggleLineLike,
  toggleLineLikeBatch as apiToggleLineLikeBatch,
} from '../js/apis/lottoRent/lottoRent'

import '../styles/_common/HeaderSimple.css'
import '../styles/lottoRent/LottoRentRecords.css'
import ErrorState from '../components/_common/ErrorState'

const DHLOTTERY_URL = 'https://dhlottery.co.kr'

const formatDateLabel = (raw) => {
  // 'YYYY-MM-DD' → 'YYYY.MM.DD'
  if (!raw) return ''
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw)
  return m ? `${m[1]}.${m[2]}.${m[3]}` : raw
}

const formatTimeLabel = (iso) => {
  if (!iso) return ''
  const m = /T(\d{2}):(\d{2})/.exec(iso)
  return m ? `${m[1]}:${m[2]}` : ''
}

export default function LottoRentRecords() {
  const navigate = useNavigate()
  const { date } = useParams()

  const [rounds, setRounds] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (!date) return
    let cancelled = false
    setLoading(true)
    setError(null)
    getRoundsByDate(date)
      .then((data) => {
        if (cancelled) return
        setRounds(
          data.map((round) => ({
            id: round.id,
            time: formatTimeLabel(round.generatedAt),
            lines: round.lines.map((line) => ({
              id: line.id,
              numbers: line.numbers,
              bonus: line.bonus,
              liked: line.liked,
            })),
          })),
        )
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
  }, [date, attempt])

  const handleBack = () => navigate(-1)
  const handleGoDhlottery = () => window.open(DHLOTTERY_URL, '_blank', 'noopener,noreferrer')

  const toggleLineLike = (roundIndex, lineIndex) => {
    const round = rounds[roundIndex]
    const line = round?.lines[lineIndex]
    if (!line) return
    const nextLiked = !line.liked
    setRounds((prev) =>
      prev.map((r, ri) =>
        ri !== roundIndex
          ? r
          : {
              ...r,
              lines: r.lines.map((l, li) => (li === lineIndex ? { ...l, liked: nextLiked } : l)),
            },
      ),
    )
    apiToggleLineLike(line.id, nextLiked).catch(() => {
      // 실패 시 원복
      setRounds((prev) =>
        prev.map((r, ri) =>
          ri !== roundIndex
            ? r
            : {
                ...r,
                lines: r.lines.map((l, li) =>
                  li === lineIndex ? { ...l, liked: !nextLiked } : l,
                ),
              },
        ),
      )
    })
  }

  const toggleAllLines = (roundIndex) => {
    const round = rounds[roundIndex]
    if (!round) return
    const allLiked = round.lines.every((l) => l.liked)
    const nextLiked = !allLiked
    const snapshot = rounds

    setRounds((prev) =>
      prev.map((r, ri) =>
        ri !== roundIndex ? r : { ...r, lines: r.lines.map((l) => ({ ...l, liked: nextLiked })) },
      ),
    )

    const updates = round.lines.map((l) => ({ lineId: l.id, liked: nextLiked }))
    apiToggleLineLikeBatch(updates).catch(() => {
      setRounds(snapshot)
    })
  }

  return (
    <>
      <header className='headerSimple'>
        <button className='headerSimple-back' onClick={handleBack}>
          <img className='back-image' src={iconBack} alt='뒤로가기' />
        </button>
        <div className='headerSimple-title'>
          <span className='title-text'>{formatDateLabel(date)}</span>
        </div>
      </header>

      <div className='lottoRentRecords'>
        <main className='lottoRentRecords-content'>
          {loading && (
            <section className='records-round lottoRentRecords-skeleton'>
              <Skeleton variant='text' className='skeleton-time' />
              <LottoLinesCardSkeleton />
            </section>
          )}
          {error && <ErrorState onAction={() => setAttempt((n) => n + 1)} />}
          {!loading && !error && rounds.length === 0 && (
            <p className='lottoRentRecords-status'>이 날짜의 기록이 없어요.</p>
          )}

          {!loading &&
            !error &&
            rounds.map((round, roundIndex) => (
              <section key={round.id} className='records-round'>
                <p className='round-time'>{round.time}</p>
                <LottoLinesCard
                  lines={round.lines}
                  likedLines={round.lines.map((l) => l.liked)}
                  onToggleLine={(lineIndex) => toggleLineLike(roundIndex, lineIndex)}
                  onToggleAll={() => toggleAllLines(roundIndex)}
                />
              </section>
            ))}
        </main>

        <footer className='lottoRentRecords-footer'>
          <button type='button' className='footer-button' onClick={handleGoDhlottery}>
            동행복권 이동
          </button>
        </footer>
      </div>
    </>
  )
}
