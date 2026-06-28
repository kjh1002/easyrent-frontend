import React from 'react'

import imgCalcIcon from '@img/home/iconCalc.svg'
import imgGasIcon from '@img/home/iconGas.svg'
import imgLottoIcon from '@img/home/iconLotto.svg'
import imgSupportIcon from '@img/home/iconSupport.svg'

import '../../styles/home/AddOn.css'
import { Link } from 'react-router-dom'

export default function AddOn() {
  return (
    <div className='home-addOn'>
      <Link className='addOn-container' to={'/moneycalc'}>
        <img className='container-icon' src={imgCalcIcon} alt="" />
        <p className='container-text'>돈 계산기</p>
      </Link>
      <Link className='addOn-container' to={'/lottorent'}>
        <img className='container-icon' src={imgLottoIcon} alt="" />
        <p className='container-text'>월세 로또</p>
      </Link>
      <Link className='addOn-container' to={'/gasbill'}>
        <img className='container-icon' src={imgGasIcon} alt="" />
        <p className='container-text'>가스비 예측</p>
      </Link>
      <Link className='addOn-container' to={'/my/counsel'}>
        <img className='container-icon' src={imgSupportIcon} alt="" />
        <p className='container-text'>고객센터</p>
      </Link>
    </div>
  )
}
