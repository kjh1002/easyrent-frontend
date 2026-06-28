import iconPlus from '@img/pay/iconPlus.svg'

import '../../../styles/payContract/5th/SetFile.css'
import FileItem from './FileItem'

export default function SetBusinessRegistration({ isActive, files = [], onOpenModal, onDeleteFile }) {
  return (
    <div className='setFifth-setFile'>
      <div className='setFile-content'>
        <div className='setFile-text'>
          <p className='text-title'>사업자 등록증 등록</p>
          <p className='text-desciption'>집주인이 법인일 경우, 사업자 등록증이 필요해요</p>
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
