import { useState } from 'react'
import HeaderSimple from '../components/_common/HeaderSimple'

import '../styles/withdraw/Withdraw.css'
import SelectWithdraw from '../components/withdraw/SelectWithdraw'
import FooterWithdraw from '../components/withdraw/FooterWithdraw'
import NavigatorWithdraw from '../components/withdraw/NavigatorWithdraw'
import ModalWithdraw from '../components/withdraw/ModalWithdraw'

export default function Withdraw() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedReason, setSelectedReason] = useState(null)
  const [isAgreed, setIsAgreed] = useState(false)

  const canWithdraw = selectedReason !== null && isAgreed

  const handleWithdraw = () => {
    if (canWithdraw) {
      setIsModalOpen(true)
    }
  }

  return (
    <div className='withdraw'>
      <ModalWithdraw
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        reason={selectedReason}
      />
      <HeaderSimple title={'회원 탈퇴'} />
      <div className='withdraw-content'>
        <SelectWithdraw selectedReason={selectedReason} onSelectReason={setSelectedReason} />
      </div>
      <FooterWithdraw />
      <NavigatorWithdraw
        isAgreed={isAgreed}
        onAgreeChange={setIsAgreed}
        onWithdraw={handleWithdraw}
        canWithdraw={canWithdraw}
      />
    </div>
  )
}
