import React from 'react'
import '../../styles/gasBill/TipGasBill.css'

// AI 팁이 없을 때(미생성/실패) 보여줄 기본 팁
const DEFAULT_TIPS = [
  '온수 온도를 40도로 낮추면 월 3,000원 절약 가능해요.',
  '외출 모드보다는 평소보다 2-3도 낮게 설정하는 게 효율적이에요.',
]

export default function TipGasBill({ tips }) {
  const list = Array.isArray(tips) && tips.length > 0 ? tips : DEFAULT_TIPS
  return (
    <div className='gasBill-tip'>
      <p className='tip-title'>가스비 절약 팁</p>
      <div className='tip-list'>
        {list.map((text, i) => (
          <div className='list-item' key={i}>
            <div className='item-number'>{i + 1}</div>
            <span className='item-text'>{text}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
