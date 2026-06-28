import { useState, useEffect, useRef } from 'react'
import * as pdfjsLib from 'pdfjs-dist'
import iconDelete from '@img/pay/iconDelete.svg'

import '../../../styles/payContract/5th/FileItem.css'

// PDF.js worker: CDN 사용 (배포 서버에서 .mjs MIME 타입이 octet-stream으로 나올 때 로컬 번들 실패 방지)
const PDFJS_WORKER_VERSION = '5.4.624'
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdn.jsdelivr.net/npm/pdfjs-dist@${PDFJS_WORKER_VERSION}/build/pdf.worker.min.mjs`

export default function FileItem({ file, onDelete }) {
  const [preview, setPreview] = useState(null)
  const [pdfPreview, setPdfPreview] = useState(null)
  const [showFullscreen, setShowFullscreen] = useState(false)
  const canvasRef = useRef(null)
  const fullscreenPagesRef = useRef(null)

  // file이 URL 객체인지 File 객체인지 확인
  const isFileUrl = typeof file === 'object' && file.url
  const isFileObject = file instanceof File

  const isPdf = isFileObject
    ? file.type === 'application/pdf'
    : (isFileUrl && file.url?.toLowerCase().endsWith('.pdf'))

  useEffect(() => {
    if (isFileUrl && !isPdf) {
      setPreview(file.url)
      return
    }
    if (isFileObject && !isPdf && file.type.startsWith('image/')) {
      const url = URL.createObjectURL(file)
      setPreview(url)
      return () => URL.revokeObjectURL(url)
    }
  }, [file, isPdf, isFileUrl, isFileObject])

  // PDF 첫 페이지 렌더링 (썸네일)
  useEffect(() => {
    if (!isPdf) return

    const loadPdf = async () => {
      await new Promise(resolve => setTimeout(resolve, 50))
      const canvas = canvasRef.current
      if (!canvas) return

      try {
        let pdfData
        if (isFileUrl) {
          const response = await fetch(file.url)
          pdfData = await response.arrayBuffer()
        } else if (isFileObject) {
          pdfData = await file.arrayBuffer()
        }

        const pdf = await pdfjsLib.getDocument({ data: pdfData }).promise
        const page = await pdf.getPage(1)
        const context = canvas.getContext('2d')

        const viewport = page.getViewport({ scale: 1 })
        const scale = Math.min(200 / viewport.width, 200 / viewport.height)
        const scaledViewport = page.getViewport({ scale })

        canvas.width = scaledViewport.width
        canvas.height = scaledViewport.height

        await page.render({ canvasContext: context, viewport: scaledViewport }).promise
        setPdfPreview(true)
      } catch (error) {
        console.error('PDF 렌더링 실패:', error)
        setPdfPreview(false)
      }
    }

    loadPdf()
  }, [file, isPdf, isFileUrl, isFileObject])

  // 풀스크린 PDF 전체 페이지 렌더링 (스크롤로 모두 보기)
  useEffect(() => {
    if (!showFullscreen || !isPdf) return

    const container = fullscreenPagesRef.current
    if (!container) return

    let cancelled = false

    const renderFullPdf = async () => {
      await new Promise(resolve => setTimeout(resolve, 100))
      if (cancelled) return

      try {
        let pdfData
        if (isFileUrl) {
          const response = await fetch(file.url)
          pdfData = await response.arrayBuffer()
        } else if (isFileObject) {
          pdfData = await file.arrayBuffer()
        }
        if (cancelled) return

        const pdf = await pdfjsLib.getDocument({ data: pdfData }).promise
        const numPages = pdf.numPages
        const maxW = window.innerWidth * 0.9
        container.innerHTML = ''

        for (let i = 1; i <= numPages; i++) {
          if (cancelled) return
          const page = await pdf.getPage(i)
          const viewport = page.getViewport({ scale: 1 })
          const scale = Math.min(maxW / viewport.width, (window.innerHeight * 0.85) / viewport.height)
          const scaledViewport = page.getViewport({ scale })

          const canvas = document.createElement('canvas')
          canvas.width = scaledViewport.width
          canvas.height = scaledViewport.height
          canvas.style.display = 'block'
          canvas.style.margin = '0 auto 12px'
          const context = canvas.getContext('2d')
          await page.render({ canvasContext: context, viewport: scaledViewport }).promise
          container.appendChild(canvas)
        }
      } catch (error) {
        if (!cancelled) console.error('풀스크린 PDF 렌더링 실패:', error)
      }
    }

    renderFullPdf()
    return () => { cancelled = true }
  }, [showFullscreen, file, isPdf, isFileUrl, isFileObject])

  // 풀스크린 열렸을 때 스크롤 방지
  useEffect(() => {
    if (showFullscreen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [showFullscreen])

  const fileName = isFileObject ? file.name : '계약서.pdf'

  return (
    <>
      <div className='setFifth-fileItem'>
        <div className='fileItem-preview' onClick={() => setShowFullscreen(true)} style={{ cursor: 'pointer' }}>
          {isPdf ? (
            <div className='preview-pdf'>
              <canvas ref={canvasRef} style={{
                maxWidth: '100%',
                maxHeight: '100%',
                objectFit: 'contain',
                display: pdfPreview ? 'block' : 'none'
              }} />
              {!pdfPreview && (
                <>
                  <div className='pdf-icon'>PDF</div>
                  <p className='pdf-name'>{fileName}</p>
                </>
              )}
            </div>
          ) : (
            <img className='preview-image' src={preview} alt={fileName} />
          )}
        </div>
        <img
          className='fileItem-delete'
          src={iconDelete}
          alt="삭제"
          onClick={() => onDelete(file)}
        />
      </div>

      {/* 풀스크린 미리보기 모달 */}
      {showFullscreen && (
        <div className='fileItem-fullscreen' onClick={() => setShowFullscreen(false)}>
          <button className='fullscreen-close' onClick={() => setShowFullscreen(false)}>✕</button>
          <div className='fullscreen-content' onClick={(e) => e.stopPropagation()}>
            {isPdf ? (
              <div
                ref={fullscreenPagesRef}
                style={{
                  overflowY: 'auto',
                  maxHeight: '90vh',
                  padding: '12px 0',
                  width: '100%',
                }}
              />
            ) : (
              <img src={preview} alt={fileName} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
            )}
          </div>
        </div>
      )}
    </>
  )
}
