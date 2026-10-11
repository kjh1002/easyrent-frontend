import AppImage from '../_common/AppImage.jsx'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import brand from '@brand'

import iconBack from '@img/signUp/iconBack.svg'
import iconHeartOutline from '@img/lottoRent/iconHeartOutline.svg'
import iconChevronRight from '@img/lottoRent/iconChevronRight.svg'

import Skeleton, { SkeletonGroup } from '../_common/Skeleton'
import LottoLinesCard from './LottoLinesCard'

import {
  getDateSummaries,
  getSavedRounds,
  toggleLineLike as apiToggleLineLike,
  toggleLineLikeBatch as apiToggleLineLikeBatch,
} from '../../js/apis/lottoRent/lottoRent'

import '../../styles/_common/HeaderSimple.css'
import '../../styles/lottoRent/ResultLottoRent.css'

const DHLOTTERY_URL = 'https://dhlottery.co.kr'
const HISTORY_SKELETON_ROWS = 2

const formatRecordLabel = (isoDate) => {
  // 'YYYY-MM-DD' → 'YYYY. MM.DD'
  if (!isoDate) return ''
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate)
  return m ? `${m[1]}. ${m[2]}.${m[3]}` : isoDate
}

export default function ResultLottoRent({ result, onBack, onRegenerate }) {
  const navigate = useNavigate()

  // 결과의 lines 자체를 로컬 state로 관리: liked 변경 시 optimistic UI 업데이트
  const [lines, setLines] = useState(() => result.lines)
  // null = 불러오는 중, [] = 기록 없음(섹션 숨김)
  const [records, setRecords] = useState(null)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      let data = []
      try {
        data = await getDateSummaries()
      } catch (error) {
        if (import.meta.env.DEV) console.debug('[ResultLottoRent] 추천 기록 조회 실패:', error)
      }
      if (!cancelled) setRecords(data ?? [])
    })()
    return () => {
      cancelled = true
    }
  }, [])

  // /saved에서 토글했거나 이전에 전체 저장했던 상태가 있을 수 있어, 마운트 시 서버의 좋아요 진실로 sync
  useEffect(() => {
    getSavedRounds()
      .then((rounds) => {
        const likedIds = new Set()
        for (const r of rounds) {
          for (const l of r.lines) likedIds.add(l.id)
        }
        setLines((prev) => prev.map((l) => ({ ...l, liked: likedIds.has(l.id) })))
      })
      .catch(() => {
        /* 실패 시 props.result.lines 의 liked 값 그대로 사용 */
      })
  }, [])

  const likedLines = lines.map((l) => l.liked)

  const handleGoSaved = () => {
    navigate('/lottorent/saved')
  }

  const toggleLineLike = (index) => {
    const line = lines[index]
    if (!line) return
    const nextLiked = !line.liked

    // optimistic update
    setLines((prev) => prev.map((l, i) => (i === index ? { ...l, liked: nextLiked } : l)))

    apiToggleLineLike(line.id, nextLiked).catch(() => {
      // 실패 시 원복
      setLines((prev) => prev.map((l, i) => (i === index ? { ...l, liked: !nextLiked } : l)))
    })
  }

  const toggleAllLines = () => {
    const allLiked = lines.every((l) => l.liked)
    const nextLiked = !allLiked
    const prevState = lines

    setLines((prev) => prev.map((l) => ({ ...l, liked: nextLiked })))

    const updates = prevState.map((l) => ({ lineId: l.id, liked: nextLiked }))
    apiToggleLineLikeBatch(updates).catch(() => {
      setLines(prevState)
    })
  }

  const handleGoDhlottery = () => {
    window.open(DHLOTTERY_URL, '_blank', 'noopener,noreferrer')
  }

  const handleOpenRecord = (date) => {
    navigate(`/lottorent/records/${date}`)
  }

  return (
    <>
      <header className='headerSimple'>
        <button className='headerSimple-back' onClick={onBack}>
          <img className='back-image' src={iconBack} alt='뒤로가기' />
        </button>
        <div className='headerSimple-title'>
          <span className='title-text'>월세 로또</span>
        </div>
        <button
          type='button'
          className='headerSimple-action'
          onClick={handleGoSaved}
          aria-label='저장된 번호 보기'
        >
          <img className='action-icon' src={iconHeartOutline} alt='' />
        </button>
      </header>

      <div className='resultLottoRent'>
        <section className='resultLottoRent-intro'>
          <p className='intro-title'>AI 번호 추천</p>
          <p className='intro-description'>{`${brand.shortName} AI가 이번주 행운의\n로또 번호 5줄을 추천해드려요.`}</p>
        </section>

        <div className='resultLottoRent-cardWrap'>
          <LottoLinesCard
            lines={lines}
            likedLines={likedLines}
            onToggleLine={toggleLineLike}
            onToggleAll={toggleAllLines}
            animate
          />
        </div>

        <div className='resultLottoRent-actions'>
          <div className='actions-row'>
            <button type='button' className='actions-button secondary' onClick={onRegenerate}>
              다시 뽑기
            </button>
            <button type='button' className='actions-button primary' onClick={handleGoDhlottery}>
              동행복권 이동
            </button>
          </div>
          <p className='actions-count'>오늘 1회 생성했어요 (회당 5줄)</p>
        </div>

        {records === null && (
          <SkeletonGroup
            className='resultLottoRent-history resultLottoRent-historySkeleton'
            label='이전 추천 기록을 불러오는 중'
          >
            <p className='history-title'>이전 추천 기록 보기</p>
            {Array.from({ length: HISTORY_SKELETON_ROWS }, (_, index) => (
              <div key={index} className='history-card'>
                <div className='history-info'>
                  <Skeleton variant='text' className='skeleton-date' />
                  <Skeleton variant='text' className='skeleton-count' />
                </div>
                <AppImage className='history-arrow' src={iconChevronRight} alt='' />
              </div>
            ))}
          </SkeletonGroup>
        )}

        {records !== null && records.length > 0 && (
          <section className='resultLottoRent-history'>
            <p className='history-title'>이전 추천 기록 보기</p>
            {records.map((record) => (
              <button
                key={record.date}
                type='button'
                className='history-card'
                onClick={() => handleOpenRecord(record.date)}
              >
                <div className='history-info'>
                  <p className='info-date'>{formatRecordLabel(record.date)}</p>
                  <p className='info-count'>{`${record.count}회 생성`}</p>
                </div>
                <img className='history-arrow' src={iconChevronRight} alt='' />
              </button>
            ))}
          </section>
        )}

        <div className='resultLottoRent-disclaimer'>
          <p className='disclaimer-heading'>본 기능은</p>
          <ul className='disclaimer-list'>
            <li className='disclaimer-item'>
              <span className='item-dot' />
              <span className='item-text'>재미를 위한 랜덤 번호 생성기이며, 당첨을 보장하지 않습니다.</span>
            </li>
            <li className='disclaimer-item'>
              <span className='item-dot' />
              <span className='item-text'>로또 구매는 개인의 판단에 따라 신중하게 결정해주세요.</span>
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}
