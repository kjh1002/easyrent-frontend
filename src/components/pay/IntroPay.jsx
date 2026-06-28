import flowPay from '@img/pay/flowPay.svg'
import { Link } from 'react-router-dom'
import brand from '@brand'

import '../../styles/pay/IntroPay.css'

export default function IntroPay() {
  return (
    <div className='pay-intro'>
      <div className='intro-text'>
        <p className='text-title'>간편한 월세 프로세스</p>
        <p className='text-description'>
          <span className='highlight'>카드</span>로 결제하면 {brand.shortName}가 안전하게 <span className='highlight'>임대인</span>에게 전달해요
        </p>
      </div>
      <div className='intro-image'>
        <img className='image-flow' src={flowPay} alt="" />
      </div>
      <Link className='intro-button' to='./contract'>
        <p className='button-text'>월세 정보 등록하기</p>
      </Link>
    </div>
  )
}
