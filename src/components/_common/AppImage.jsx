import { useCallback, useLayoutEffect, useRef, useState } from 'react'

// A new source gets a new DOM image, so WebKit cannot retain the previous bitmap.
export default function AppImage(props) {
  return <ImageRequest key={JSON.stringify([props.src, props.srcSet, props.sizes])} {...props} />
}

function ImageRequest({ ref: forwardedRef, style, onLoad, onError, ...props }) {
  const [status, setStatus] = useState('loading')
  const imageRef = useRef(null)
  const setImageRef = useCallback((image) => {
    imageRef.current = image
    if (typeof forwardedRef === 'function') return forwardedRef(image)
    if (forwardedRef) forwardedRef.current = image
  }, [forwardedRef])

  // 캐시된 이미지는 마운트 시점에 이미 complete 상태 — load 이벤트를 기다리면 1~2프레임 사라졌다 나타나므로
  // 첫 페인트 전에 바로 표시한다 (스켈레톤 → 실제 화면 전환 시 아이콘 깜빡임 방지)
  useLayoutEffect(() => {
    const image = imageRef.current
    if (image?.complete && image.naturalWidth > 0) setStatus('ready')
  }, [])

  async function handleLoad(event) {
    const image = event.currentTarget
    const source = image.currentSrc
    try { await image.decode() } catch { /* Some SVG decoders reject after a successful load. */ }
    if (imageRef.current !== image || image.currentSrc !== source || !image.naturalWidth) return
    setStatus('ready')
    onLoad?.(event)
  }

  return <img {...props} ref={setImageRef} decoding="async"
    data-image-state={status}
    style={{ ...style, ...(status !== 'ready' ? { opacity: 0 } : {}) }}
    onLoad={handleLoad}
    onError={(event) => { setStatus('error'); onError?.(event) }}
  />
}
