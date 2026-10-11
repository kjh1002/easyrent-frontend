import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

import ContentPolicyDetailSkeleton from './ContentPolicyDetailSkeleton'

import '../../styles/policyDetail/ContentPolicyDetail.css'
import { getPolicyDetail } from '../../js/apis/counsel/policy'

function renderInline(text, baseKey) {
  const tokens = []
  let buffer = ''
  let i = 0
  let key = 0

  const flush = () => {
    if (buffer) {
      tokens.push(buffer)
      buffer = ''
    }
  }

  while (i < text.length) {
    if (text[i] === '*' && text[i + 1] === '*') {
      const end = text.indexOf('**', i + 2)
      if (end !== -1) {
        flush()
        tokens.push(<strong key={`${baseKey}-s${key++}`}>{text.slice(i + 2, end)}</strong>)
        i = end + 2
        continue
      }
    }
    if (text[i] === '`') {
      const end = text.indexOf('`', i + 1)
      if (end !== -1) {
        flush()
        tokens.push(<code key={`${baseKey}-c${key++}`}>{text.slice(i + 1, end)}</code>)
        i = end + 1
        continue
      }
    }
    buffer += text[i]
    i++
  }
  flush()
  return tokens
}

function parseMarkdown(content) {
  if (!content) return []
  const lines = content.split('\n')
  const blocks = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i]
    const trimmed = line.trim()

    if (!trimmed) {
      i++
      continue
    }

    if (trimmed.startsWith('### ')) {
      blocks.push(<h3 key={`h3-${i}`}>{renderInline(trimmed.slice(4), `h3-${i}`)}</h3>)
      i++
      continue
    }
    if (trimmed.startsWith('## ')) {
      blocks.push(<h2 key={`h2-${i}`}>{renderInline(trimmed.slice(3), `h2-${i}`)}</h2>)
      i++
      continue
    }
    if (trimmed.startsWith('# ')) {
      blocks.push(<h1 key={`h1-${i}`}>{renderInline(trimmed.slice(2), `h1-${i}`)}</h1>)
      i++
      continue
    }

    if (
      /^\d+\)\s+/.test(trimmed) ||
      /^제\d+조\s/.test(trimmed) ||
      trimmed === '부칙'
    ) {
      blocks.push(
        <p key={`sec-${i}`} className='policy-section-heading'>
          {renderInline(trimmed, `sec-${i}`)}
        </p>
      )
      i++
      continue
    }

    if (trimmed === '---') {
      blocks.push(<hr key={`hr-${i}`} />)
      i++
      continue
    }

    if (trimmed.startsWith('> ')) {
      const quoteLines = []
      const start = i
      while (i < lines.length && lines[i].trim().startsWith('> ')) {
        quoteLines.push(lines[i].trim().slice(2))
        i++
      }
      blocks.push(
        <blockquote key={`bq-${start}`}>
          {quoteLines.map((l, idx) => (
            <p key={idx}>{renderInline(l, `bq-${start}-${idx}`)}</p>
          ))}
        </blockquote>
      )
      continue
    }

    if (
      trimmed.startsWith('|') &&
      trimmed.endsWith('|') &&
      i + 1 < lines.length &&
      lines[i + 1].trim().match(/^\|[-:\s|]+\|$/)
    ) {
      const headers = trimmed.split('|').slice(1, -1).map(c => c.trim())
      const start = i
      i += 2
      const rows = []
      while (i < lines.length) {
        const t = lines[i].trim()
        if (!t.startsWith('|') || !t.endsWith('|')) break
        rows.push(t.split('|').slice(1, -1).map(c => c.trim()))
        i++
      }
      blocks.push(
        <table key={`tbl-${start}`}>
          <thead>
            <tr>
              {headers.map((h, idx) => (
                <th key={idx}>{renderInline(h, `tbl-${start}-h${idx}`)}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, ridx) => (
              <tr key={ridx}>
                {row.map((c, cidx) => (
                  <td key={cidx}>{renderInline(c, `tbl-${start}-${ridx}-${cidx}`)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )
      continue
    }

    const orderedMatch = line.match(/^(\s*)(\d+)\.\s+(.+)$/)
    if (orderedMatch) {
      const baseIndent = orderedMatch[1].length
      const items = []
      const start = i
      while (i < lines.length) {
        const cur = lines[i]
        const m = cur.match(/^(\s*)(\d+)\.\s+(.+)$/)
        if (m) {
          const indent = m[1].length
          if (indent === baseIndent) {
            items.push({ text: m[3], nested: [] })
            i++
            continue
          } else if (indent > baseIndent && items.length > 0) {
            items[items.length - 1].nested.push(m[3])
            i++
            continue
          } else {
            break
          }
        }
        const indented = cur.match(/^(\s+)(.+)$/)
        if (indented && indented[1].length > baseIndent && items.length > 0) {
          items[items.length - 1].nested.push(indented[2])
          i++
          continue
        }
        break
      }
      blocks.push(
        <ol key={`ol-${start}`}>
          {items.map((item, idx) => (
            <li key={idx}>
              {renderInline(item.text, `ol-${start}-${idx}`)}
              {item.nested.length > 0 && (
                <div className='nested-items'>
                  {item.nested.map((n, nidx) => (
                    <div key={nidx} className='nested-item'>
                      {renderInline(n, `ol-${start}-${idx}-${nidx}`)}
                    </div>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ol>
      )
      continue
    }

    if (trimmed.startsWith('- ')) {
      const items = []
      const start = i
      while (i < lines.length && lines[i].trim().startsWith('- ')) {
        items.push(lines[i].trim().slice(2))
        i++
      }
      blocks.push(
        <ul key={`ul-${start}`}>
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item, `ul-${start}-${idx}`)}</li>
          ))}
        </ul>
      )
      continue
    }

    blocks.push(<p key={`p-${i}`}>{renderInline(trimmed, `p-${i}`)}</p>)
    i++
  }

  return blocks
}

export default function ContentPolicyDetail() {
  const { code } = useParams()
  const [policy, setPolicy] = useState(null)
  const [loading, setLoading] = useState(true)
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let cancelled = false
    const fetchPolicyDetail = async () => {
      setLoading(true)
      setFailed(false)
      try {
        const data = await getPolicyDetail(code)
        if (cancelled) return
        setPolicy(data)
      } catch (error) {
        if (import.meta.env.DEV) console.debug('[ContentPolicyDetail] 약관 상세 조회 실패:', error)
        if (cancelled) return
        setPolicy(null)
        setFailed(true)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    fetchPolicyDetail()
    return () => { cancelled = true }
  }, [code, attempt])

  if (loading) return <ContentPolicyDetailSkeleton />
  if (failed || !policy) {
    return (
      <div className='policyDetail-content'>
        <div className='content-error' role='alert'>
          <p className='error-text'>약관을 불러오지 못했어요.</p>
          <p className='error-subtext'>네트워크 상태를 확인하고 다시 시도해 주세요.</p>
          <button type='button' className='error-retry' onClick={() => setAttempt((n) => n + 1)}>
            다시 시도
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className='policyDetail-content'>
      <div className='content-info'>
        <p className='info-title'>{policy.title}</p>
        <p className='info-date'>{policy.date}</p>
      </div>
      <div className='content-policy'>
        <div className='policy-text'>{parseMarkdown(policy.content)}</div>
      </div>
    </div>
  )
}
