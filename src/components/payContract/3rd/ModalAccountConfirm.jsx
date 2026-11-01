import { BANKS_BY_ID } from './banks'

import '../../../styles/payContract/ModalContinue.css'

export default function ModalAccountConfirm({ isOpen, bankData, depositorName, onNo, onYes }) {
  if (!isOpen) return null

  return (
    <>
      <div className='payContract-overlay'></div>
      <div className='payContract-modalContinue accountConfirm'>
        <div className='modalContinue-text'>
          <p className='text-title'>입력한 계좌가 맞나요?</p>
          <p className='text-desciption'>잘못 입력하면 월세 송금이 실패할 수 있어요</p>
        </div>
        <div className='modalContinue-account'>
          <p className='account-bank'>{BANKS_BY_ID[bankData?.selectedBank]?.label}</p>
          <p className='account-number'>{bankData?.accountNumber}</p>
          <p className='account-name'>예금주 {depositorName}</p>
        </div>
        <div className='modalContinue-button'>
          <button className='button no' onClick={onNo}>다시 입력</button>
          <button className='button yes' onClick={onYes}>네, 맞아요</button>
        </div>
      </div>
    </>
  )
}
