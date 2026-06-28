import React, { useState, useEffect, useRef } from 'react'
import '../../styles/gasBill/GraphGasBill.css'

/**
 * 가스비 4-포인트 막대 그래프 (3개 입력 + 1 예측).
 * @param {{ latest: { graph: Array<{ label: string, value: number, predicted: boolean }> } | null }} props
 */
export default function GraphGasBill({ latest }) {
  const [selectedIndex, setSelectedIndex] = useState(null)
  const [isVisible, setIsVisible] = useState(false)
  const graphRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (graphRef.current && !graphRef.current.contains(e.target)) {
        setSelectedIndex(null)
      }
    }
    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 },
    )
    if (graphRef.current) observer.observe(graphRef.current)
    return () => observer.disconnect()
  }, [])

  const graphData = latest?.graph ?? []

  if (graphData.length === 0) {
    return (
      <div className='gasBill-graph' ref={graphRef}>
        <p className='graph-title'>요금 추이</p>
        <p className='graph-empty'>예측 기록을 남기면 추이가 표시돼요.</p>
      </div>
    )
  }

  const maxValue = Math.max(...graphData.map((item) => item.value))
  const yAxisMax = Math.max(100, Math.ceil(maxValue / 100) * 100)
  const yAxisLabels = Array.from({ length: 5 }, (_, i) => {
    const val = yAxisMax - (yAxisMax / 4) * i
    return val >= 10000 ? `${val / 10000}만` : val === 0 ? '0' : `${val}`
  })

  const handleBarClick = (index) => {
    setSelectedIndex(selectedIndex === index ? null : index)
  }

  return (
    <div className='gasBill-graph' ref={graphRef}>
      <p className='graph-title'>요금 추이</p>
      <div className='graph-content'>
        <div className='graph-yaxis'>
          {yAxisLabels.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
        <div className='graph-chart'>
          <div className='chart-bars'>
            {graphData.map((item, index) => {
              const isRight = index >= graphData.length / 2
              const tooltipAlign = isRight ? 'tooltip-right' : 'tooltip-left'
              const monthText = item.label.split('.')[1] ?? ''
              const monthNum = parseInt(monthText, 10)
              const isActive = item.predicted
              return (
                <div className='bar-group' key={item.label}>
                  <div className='bar-wrapper' onClick={() => handleBarClick(index)}>
                    {selectedIndex === index && (
                      <div
                        className={`bar-tooltip ${tooltipAlign}`}
                        style={{ bottom: `${(item.value / yAxisMax) * 70}%` }}
                      >
                        <span className='tooltip-date'>{item.label}</span>
                        <span className={`tooltip-value ${isActive ? 'value-active' : ''}`}>
                          {item.value.toLocaleString()}원
                        </span>
                      </div>
                    )}
                    <div
                      className={`bar ${isActive ? 'bar-active' : selectedIndex === index ? 'bar-selected' : ''}`}
                      style={{
                        height: isVisible ? `${(item.value / yAxisMax) * 100}%` : '0%',
                        transitionDelay: `${index * 0.1}s`,
                      }}
                    />
                  </div>
                  <span className={`bar-label ${isActive ? 'label-active' : ''}`}>
                    {Number.isFinite(monthNum) ? `${monthNum}월` : item.label}
                  </span>
                </div>
              )
            })}
          </div>
          <div className='chart-baseline' />
        </div>
      </div>
    </div>
  )
}
