import iconPlus from '@img/pay/iconPlus.svg'

import '../../../styles/payContract/5th/SetFile.css'
import FileItem from './FileItem'

export default function SetLeaseAgreement({ isActive, files = [], onOpenModal, onDeleteFile }) {
  return (
    <div className='setFifth-setFile'>
      <div className='setFile-content'>
        <div className='setFile-text'>
          <p className='text-title'>임대차 계약서 등록</p>
          <p className='text-desciption'>정확한 심사를 위해 계약서가 필요해요</p>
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
