import '../../styles/payContract/ModalContinue.css'

export default function ModalContinue({ isOpen, onNo, onYes }) {
  if (!isOpen) return null

  return (
    <>
      <div className={`payContract-overlay`}></div>
      <div className='payContract-modalContinue'>
        <div className='modalContinue-text'>
          <p className='text-desciption'>이전에 작성한 내용이 있어요</p>
          <p className='text-title'>작성 내용 이어서 하시겠습니까?</p>
        </div>
        <div className='modalContinue-button'>
          <button className='button no' onClick={onNo}>아니요, 신규 작성</button>
          <button className='button yes' onClick={onYes}>네, 이어서 작성</button>
        </div>
      </div>
    </>
  )
}
