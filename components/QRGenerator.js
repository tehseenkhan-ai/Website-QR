import React, { useRef, useState } from 'react'
import QRCode from 'qrcode'

export default function QRGenerator() {
  const [url, setUrl] = useState('https://')
  const [error, setError] = useState('')
  const [fg, setFg] = useState('#111827')
  const [bg, setBg] = useState('#ffffff')
  const [size, setSize] = useState(600)
  const canvasRef = useRef(null)

  const generate = async () => {
    setError('')
    if (!url || !/^https?:\/\/.+/.test(url)) {
      setError('Please enter a valid URL starting with http:// or https://')
      return
    }

    try {
      const canvas = canvasRef.current
      await QRCode.toCanvas(canvas, url, {
        errorCorrectionLevel: 'H',
        color: { dark: fg, light: bg },
        width: size
      })
    } catch (e) {
      console.error(e)
      setError('Failed to generate QR code')
    }
  }

  const downloadPNG = (filename = 'qrcode.png') => {
    const canvas = canvasRef.current
    const urlData = canvas.toDataURL('image/png')
    const a = document.createElement('a')
    a.href = urlData
    a.download = filename
    a.click()
  }

  const downloadJPG = (filename = 'qrcode.jpg') => {
    const canvas = canvasRef.current

    // Create a new canvas with white background for JPG
    const tmp = document.createElement('canvas')
    tmp.width = canvas.width
    tmp.height = canvas.height
    const ctx = tmp.getContext('2d')
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, tmp.width, tmp.height)
    ctx.drawImage(canvas, 0, 0)
    const urlData = tmp.toDataURL('image/jpeg', 0.95)
    const a = document.createElement('a')
    a.href = urlData
    a.download = filename
    a.click()
  }

  return (
    <div className="qr-generator">
      <div className="input-row">
        <input aria-label="URL input" value={url} onChange={e => setUrl(e.target.value)} />
        <button onClick={generate}>Generate</button>
      </div>

      <div className="options">
        <label>Foreground <input type="color" value={fg} onChange={e => setFg(e.target.value)} /></label>
        <label>Background <input type="color" value={bg} onChange={e => setBg(e.target.value)} /></label>
        <label>Size
          <select value={size} onChange={e => setSize(parseInt(e.target.value, 10))}>
            <option value={300}>300</option>
            <option value={600}>600</option>
            <option value={1200}>1200</option>
          </select>
        </label>
      </div>

      {error && <div className="error">{error}</div>}

      <div className="preview">
        <canvas ref={canvasRef} width={size} height={size} aria-label="QR preview" />
      </div>

      <div className="downloads">
        <button onClick={() => downloadPNG()}>Download PNG</button>
        <button onClick={() => downloadJPG()}>Download JPG</button>
      </div>

      <style jsx>{`
        .qr-generator { margin-top: 16px; }
        .input-row { display:flex; gap:8px; }
        input[aria-label="URL input"] { flex:1; padding:8px; border-radius:8px; border:1px solid #e5e7eb }
        button { background:#7c3aed; color:#fff; border:none; padding:8px 12px; border-radius:8px }
        .options { margin-top:12px; display:flex; gap:12px; align-items:center }
        .preview { margin-top:12px; padding:12px; background:#f9fafb; display:inline-block; border-radius:8px }
        .downloads { margin-top:12px; display:flex; gap:8px }
        .error { color:#b91c1c; margin-top:8px }
      `}</style>
    </div>
  )
}
