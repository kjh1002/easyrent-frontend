import iconHeartSmallFilled from '@img/lottoRent/iconHeartSmallFilled.svg'
import iconHeartSmallOutline from '@img/lottoRent/iconHeartSmallOutline.svg'
import iconPlus from '@img/lottoRent/iconPlus.svg'

const LINE_LABELS = ['A', 'B', 'C', 'D', 'E']

const numberColor = (n) => {
  if (n <= 10) return 'yellow'
  if (n <= 20) return 'blue'
  if (n <= 30) return 'red'
  if (n <= 40) return 'gray'
  return 'green'
}

export default function SavedRoundCard({ round, onToggleLine }) {
  const lineCount = round.lines.length

  return (
    <article className='savedRoundCard'>
      <header className='savedRoundCard-header'>
        <span className='header-date'>{round.dateTimeLabel}</span>
        <span className='header-count'>{lineCount}줄</span>
      </header>

      <ul className='savedRoundCard-lines'>
        {round.lines.map((line, lineIndex) => (
          <li key={line.id ?? lineIndex} className='line'>
            <span className='line-label'>{LINE_LABELS[lineIndex]}</span>
            <div className='line-numbers'>
              {line.numbers.map((n, i) => (
                <span key={i} className={`number number-${numberColor(n)}`}>{n}</span>
              ))}
              <img className='line-plus' src={iconPlus} alt='보너스' />
              <span className={`number number-${numberColor(line.bonus)}`}>{line.bonus}</span>
            </div>
            <button
              type='button'
              className='line-like'
              onClick={() => onToggleLine(round.id, line.id ?? lineIndex)}
              aria-label={line.liked ? '저장 해제' : '다시 저장'}
              aria-pressed={line.liked}
            >
              <img src={line.liked ? iconHeartSmallFilled : iconHeartSmallOutline} alt='' />
            </button>
          </li>
        ))}
      </ul>
    </article>
  )
}
