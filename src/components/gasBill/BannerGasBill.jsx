import React from 'react'

import imgBannerBg from '@img/home/banner-bg.svg'

import '../../styles/gasBill/BannerGasBill.css'

const formatLabel = (yyyymm) => {
  // 'YYYY-MM' → 'M월'
  if (!yyyymm) return ''
  const m = /^(\d{4})-(\d{2})$/.exec(yyyymm)
  return m ? `${parseInt(m[2], 10)}월` : yyyymm
}

export default function BannerGasBill({ latest, loading }) {
  if (loading && !latest) {
    return (
      <div className='gasBill-banner'>
        <img src={imgBannerBg} alt='' className='banner-bg' />
        <div className='banner-container'>
          <div className='container-title'>
            <p className='title-text'>예측 데이터를 불러오는 중...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!latest) {
    return (
      <div className='gasBill-banner'>
        <img src={imgBannerBg} alt='' className='banner-bg' />
        <div className='banner-container'>
          <div className='container-badge'>
            <p className='badge-text'>아직 기록이 없어요</p>
          </div>
          <div className='container-title'>
            <p className='title-text'>최근 3개월 요금을 입력하면</p>
            <p className='title-text'>다음 달 요금을 예측해드려요</p>
          </div>
        </div>
      </div>
    )
  }

  const diff = latest.diffFromLast
  const diffText = diff === 0
    ? '지난달과 동일'
    : diff < 0
      ? `${Math.abs(diff).toLocaleString()}원 감소 예상`
      : `${diff.toLocaleString()}원 증가 예상`

  return (
    <div className='gasBill-banner'>
      <img src={imgBannerBg} alt='' className='banner-bg' />
      <div className='banner-container'>

        <div className='container-title'>
          <p className='title-text'>{formatLabel(latest.predictedMonth)} 예상 청구액</p>
          <p className='title-text'>
            <span className='highlight'>{latest.predictedAmount.toLocaleString()}</span>원
          </p>
        </div>
        <div className='container-predict'>
          <p className='predict-title'>지난달 대비</p>
          <p className='predict-value'>{diffText}</p>
        </div>
      </div>
    </div>
  )
}
