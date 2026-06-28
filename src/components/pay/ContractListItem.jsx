import { useNavigate } from 'react-router-dom'
import iconHome from '@img/pay/iconAliasHome.svg'
import iconArrowRight from '@img/signUp/iconArrow.svg'
import '../../styles/pay/ContractListItem.css'

export default function ContractListItem({ contract }) {
    const navigate = useNavigate()

    // 주소 별칭에 따른 아이콘 (추후 확장 가능)
    const getAliasIcon = (alias) => {
        // 기본적으로 집 아이콘 사용
        return iconHome
    }

    // 금액 포맷팅 (숫자 → "500,000원")
    const formatAmount = (amount) => {
        if (!amount && amount !== 0) return '0원'
        return `${amount.toLocaleString('ko-KR')}원`
    }

    // 날짜 포맷팅 (YYYY-MM-DD → YYYY-MM-DD)
    const formatDate = (dateStr) => {
        if (!dateStr) return '-'
        // 이미 "YYYY-MM-DD" 형식이면 그대로 사용
        return dateStr.replace(/-/g, '-')
    }

    const handleClick = () => {
        navigate(`/pay/contract/detail/${contract.id}`)
    }

    return (
        <div className='contract-list-item' onClick={handleClick}>
            <div className='contract-item-left'>
                <img className='contract-item-icon' src={getAliasIcon(contract.alias)} alt="" />
                <div className='contract-item-info'>
                    <p className='info-address'>{contract.address}</p>
                    <p className='info-amount'>월세 {formatAmount(contract.amount)}</p>
                    <p className='info-date'>{contract.paymentDateLabel} {formatDate(contract.nextPayDate)}</p>
                </div>
            </div>
            <img className='contract-item-arrow' src={iconArrowRight} alt="" />
        </div>
    )
}
