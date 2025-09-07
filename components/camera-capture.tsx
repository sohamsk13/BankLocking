"use client"

import { useEffect, useRef, useState } from "react"

type Props = {
  onCapture: (dataUrl: string) => void
  width?: number
  height?: number
}

export default function CameraCapture({ onCapture, width = 320, height = 240 }: Props) {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let stream: MediaStream
    const init = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: true })
        if (videoRef.current) {
          videoRef.current.srcObject = stream
          await videoRef.current.play()
          setReady(true)
        }
      } catch (e) {
        console.error("camera error", e)
      }
    }
    init()
    return () => {
      if (stream) stream.getTracks().forEach((t) => t.stop())
    }
  }, [])

  const capture = () => {
    const video = videoRef.current
    const canvas = canvasRef.current
    if (!video || !canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    ctx.drawImage(video, 0, 0, width, height)
    const dataUrl = canvas.toDataURL("image/jpeg", 0.9)
    onCapture(dataUrl)
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <video ref={videoRef} width={width} height={height} className="rounded border" />
      <canvas ref={canvasRef} width={width} height={height} className="hidden" />
      <button
        className="px-3 py-2 rounded bg-blue-600 text-white disabled:opacity-50"
        onClick={capture}
        disabled={!ready}
      >
        Capture
      </button>
    </div>
  )
}
