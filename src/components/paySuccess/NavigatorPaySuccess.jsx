import { useNavigate } from 'react-router-dom'
import '../../styles/paySuccess/NavigatorPaySuccess.css'

export default function NavigatorPaySuccess({ id, paymentId }) {
  const navigate = useNavigate()

  const handleHome = () => {
    navigate('/')
  }

  const handlePayDetail = () => {
    if (paymentId) {
      navigate(`/my/pay/history/${paymentId}`)
    } else {
      navigate('/my/pay/history')
    }
  }

  const showPayDetailButton = id != null

  return (
    <div className='payResult-navigator'>
      {showPayDetailButton && (
        <button className='navigator-button top' onClick={handlePayDetail}>결제 상세 내역 보기</button>
      )}
      <button className='navigator-button bottom' onClick={handleHome}>홈으로 이동</button>
    </div>
  )
}
