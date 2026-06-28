import { useNavigate } from 'react-router-dom'
import '../../styles/paySuccess/NavigatorPaySuccess.css'

export default function NavigatorPayCancel({ id }) {
  const navigate = useNavigate()

  const handleHome = () => {
    navigate('/')
  }

  const handlePayDetail = () => {
    navigate(`/pay/proceed/${id}`)
  }

  return (
    <div className='payResult-navigator'>
      <button className='navigator-button top' onClick={handleHome}>홈으로 이동</button>
      <button className='navigator-button bottom' onClick={handlePayDetail}>다시 결제하기</button>
    </div>
  )
}
