import { useState, useEffect, useRef } from 'react'

import '../../../styles/payContract/5th/SetFifth.css'
import SetLeaseAgreement from './SetLeaseAgreement'
import ModalUpload from './ModalUpload'
import SetContractExtension from './SetContractExtension'
import SetBusinessRegistration from './SetBusinessRegistration'
import FooterFileCaution from './FooterFileCaution'
import FooterLawCaution from './FooterLawCaution'

export default function SetFifth({ data, isCorporation, fourthData, onValidChange, onDataChange }) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [activeUploadType, setActiveUploadType] = useState(null)

  // 각 서류 타입별 파일 상태
  const [leaseFiles, setLeaseFiles] = useState(data?.leaseFiles || [])
  const [extensionFiles, setExtensionFiles] = useState(data?.extensionFiles || [])
  const [businessFiles, setBusinessFiles] = useState(data?.businessFiles || [])

  // data prop이 변경될 때 내부 state 동기화
  const isSyncingFromProp = useRef(false)
  useEffect(() => {
    if (data) {
      isSyncingFromProp.current = true
      setLeaseFiles(data.leaseFiles || [])
      setExtensionFiles(data.extensionFiles || [])
      setBusinessFiles(data.businessFiles || [])
      setTimeout(() => { isSyncingFromProp.current = false }, 0)
    }
  }, [data])

  // 조건부 표시
  const showExtension = fourthData?.isContractExtended === true
  const showBusiness = isCorporation === true

  useEffect(() => {
    const isLeaseValid = leaseFiles.length > 0
    const isExtensionValid = !showExtension || extensionFiles.length > 0
    const isBusinessValid = !showBusiness || businessFiles.length > 0
    onValidChange?.(isLeaseValid && isExtensionValid && isBusinessValid)
  }, [leaseFiles, extensionFiles, businessFiles, showExtension, showBusiness, onValidChange])

  useEffect(() => {
    if (!isSyncingFromProp.current) {
      onDataChange?.({ leaseFiles, extensionFiles, businessFiles })
    }
  }, [leaseFiles, extensionFiles, businessFiles, onDataChange])

  const handleOpenModal = (uploadType) => {
    setActiveUploadType(uploadType)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setActiveUploadType(null)
  }

  const handleFileSelect = (selectedFiles) => {
    switch (activeUploadType) {
      case 'lease':
        setLeaseFiles(prev => [...prev, ...selectedFiles])
        break
      case 'extension':
        setExtensionFiles(prev => [...prev, ...selectedFiles])
        break
      case 'business':
        setBusinessFiles(prev => [...prev, ...selectedFiles])
        break
    }
    setIsModalOpen(false)
    setActiveUploadType(null)
  }

  const handleLeaseDelete = (fileToDelete) => {
    setLeaseFiles(prev => prev.filter(file => file !== fileToDelete))
  }

  const handleExtensionDelete = (fileToDelete) => {
    setExtensionFiles(prev => prev.filter(file => file !== fileToDelete))
  }

  const handleBusinessDelete = (fileToDelete) => {
    setBusinessFiles(prev => prev.filter(file => file !== fileToDelete))
  }

  return (
    <>
      <div className='payContract-setFifth'>
        <div className='setFifth-text'>
          <p className='text-title'>임대차 계약서를 등록하세요</p>
          <p className='text-description'>계약서 업로드하거나 사진을 촬영해주세요</p>
        </div>
        <div className='setFifth-content'>
          <SetLeaseAgreement
            isActive={leaseFiles.length > 0}
            files={leaseFiles}
            onOpenModal={() => handleOpenModal('lease')}
            onDeleteFile={handleLeaseDelete}
          />
          {showExtension && (
            <SetContractExtension
              isActive={extensionFiles.length > 0}
              files={extensionFiles}
              onOpenModal={() => handleOpenModal('extension')}
              onDeleteFile={handleExtensionDelete}
            />
          )}
          {showBusiness && (
            <SetBusinessRegistration
              isActive={businessFiles.length > 0}
              files={businessFiles}
              onOpenModal={() => handleOpenModal('business')}
              onDeleteFile={handleBusinessDelete}
            />
          )}
        </div>
      </div>

      <div className='setFifth-footer'>
        <FooterFileCaution />
        <FooterLawCaution />
      </div>

      {isModalOpen && (
        <ModalUpload
          onClose={handleCloseModal}
          onFileSelect={handleFileSelect}
        />
      )}
    </>
  )
}
