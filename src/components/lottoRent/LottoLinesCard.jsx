import iconHeartChip from '@img/lottoRent/iconHeartChip.svg'
import iconHeartSmallOutline from '@img/lottoRent/iconHeartSmallOutline.svg'
import iconHeartSmallFilled from '@img/lottoRent/iconHeartSmallFilled.svg'
import iconPlus from '@img/lottoRent/iconPlus.svg'

import '../../styles/lottoRent/LottoLinesCard.css'

const LINE_LABELS = ['A', 'B', 'C', 'D', 'E']

const numberColor = (n) => {
  if (n <= 10) return 'yellow'
  if (n <= 20) return 'blue'
  if (n <= 30) return 'red'
  if (n <= 40) return 'gray'
  return 'green'
}

export default function LottoLinesCard({
  lines,
  likedLines,
  onToggleLine,
  onToggleAll,
  animate = false,
}) {
  return (
    <div className={`lottoLinesCard${animate ? ' animate' : ''}`}>
      <button type='button' className='card-saveAll' onClick={onToggleAll}>
        <img className='saveAll-icon' src={iconHeartChip} alt='' />
        <span className='saveAll-text'>전체 저장</span>
      </button>

      <ul className='card-lines'>
        {lines.map((line, lineIndex) => (
          <li key={lineIndex} className='line'>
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
              onClick={() => onToggleLine(lineIndex)}
              aria-label={likedLines[lineIndex] ? '이 줄 좋아요 해제' : '이 줄 좋아요'}
              aria-pressed={likedLines[lineIndex]}
            >
              <img
                className='like-icon'
                src={likedLines[lineIndex] ? iconHeartSmallFilled : iconHeartSmallOutline}
                alt=''
              />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
