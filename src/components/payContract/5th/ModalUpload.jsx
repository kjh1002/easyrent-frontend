import { useState, useRef } from 'react'

import iconClose from '@img/home/x-close.svg'
import iconFile from '@img/pay/iconFile.svg'
import iconCamera from '@img/pay/iconCamera.svg'

import '../../../styles/payContract/5th/ModalUpload.css'

export default function ModalUpload({ onClose, onFileSelect }) {
  const [isClosing, setIsClosing] = useState(false)
  const [activeButton, setActiveButton] = useState(null)
  const fileInputRef = useRef(null)
  const cameraInputRef = useRef(null)

  const handleClose = () => {
    setIsClosing(true)
    setTimeout(() => {
      onClose?.()
    }, 300)
  }

  const handleFileUploadClick = () => {
    setActiveButton('file')
    fileInputRef.current?.click()
  }

  const handleCameraClick = () => {
    setActiveButton('camera')
    cameraInputRef.current?.click()
  }

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files)
    if (selectedFiles.length > 0) {
      onFileSelect?.(selectedFiles)
    }
  }

  return (
    <>
      <div className={`setFifth-modalBg ${isClosing ? 'closing' : ''}`} onClick={handleClose}></div>
      <div className={`setFifth-modalUpload ${isClosing ? 'closing' : ''}`}>
        <div className='modalUpload-header'>
          <p className='header-title'>임대차 계약서 등록</p>
          <img
            className='header-close'
            src={iconClose}
            alt="닫기"
            onClick={handleClose}
          />
        </div>
        <div className='modalUpload-buttonList'>
          <div className={`buttonList-button ${activeButton === 'file' ? 'active' : ''}`} onClick={handleFileUploadClick}>
            <img className='button-image' src={iconFile} alt="" />
            <div className='button-text'>
              <p className='text-title'>파일 업로드</p>
              <p className='text-desciption'>갤러리에서 파일을 선택해주세요</p>
              <p className='text-info'>JPG, PNG, HEIC, WEBP, PDF (최대 10MB)</p>
            </div>
          </div>
          <div className={`buttonList-button ${activeButton === 'camera' ? 'active' : ''}`} onClick={handleCameraClick}>
            <img className='button-image' src={iconCamera} alt="" />
            <div className='button-text'>
              <p className='text-title'>사진 촬영</p>
              <p className='text-desciption'>갤러리에서 파일을 선택해주세요</p>
              <p className='text-info'>선명하게 전체가 보이도록 촬영</p>
            </div>
          </div>
        </div>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept=".jpg,.jpeg,.png,.heic,.heif,.webp,.pdf,image/*"
          multiple
          style={{ display: 'none' }}
        />
        <input
          type="file"
          ref={cameraInputRef}
          onChange={handleFileChange}
          accept="image/*"
          capture="environment"
          style={{ display: 'none' }}
        />
      </div>
    </>
  )
}
