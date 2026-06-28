import iconPlus from '@img/pay/iconPlus.svg'

import '../../../styles/payContract/5th/SetFile.css'
import FileItem from './FileItem'

export default function SetContractExtension({ isActive, files = [], onOpenModal, onDeleteFile }) {
  return (
    <div className='setFifth-setFile'>
      <div className='setFile-content'>
        <div className='setFile-text'>
          <p className='text-title'>계약 연장 확인서 등록</p>
          <p className='text-desciption'>계약 연장서가 없다면,<br /> 대화 또는 이체 내용을 첨부해주세요</p>
        </div>
        <div
          className={`setFile-button ${isActive ? 'active' : ''}`}
          onClick={onOpenModal}
        >
          <img className='button-icon' src={iconPlus} alt="" />
        </div>
      </div>


      <div className='setFile-fileList'>
        {files.map((file, index) => (
          <FileItem key={index} file={file} onDelete={onDeleteFile} />
        ))}
      </div>
    </div>
  )
}
