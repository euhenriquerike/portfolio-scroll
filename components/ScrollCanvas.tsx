'use client'

import { useEffect, useRef } from 'react'

const TOTAL_FRAMES = 207

export default function ScrollCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const framesRef = useRef<HTMLImageElement[]>([])
  const currentFrameRef = useRef(0)
  const rafRef = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    const section = sectionRef.current
    if (!canvas || !section) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const setSize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    setSize()

    const drawFrame = (index: number) => {
      const frame = framesRef.current[index]
      if (!frame?.complete) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const scale = Math.max(
        canvas.width / frame.naturalWidth,
        canvas.height / frame.naturalHeight
      )
      const x = (canvas.width - frame.naturalWidth * scale) / 2
      const y = (canvas.height - frame.naturalHeight * scale) / 2
      ctx.drawImage(frame, x, y, frame.naturalWidth * scale, frame.naturalHeight * scale)
    }

    const onScroll = () => {
      const rect = section.getBoundingClientRect()
      const sectionHeight = section.offsetHeight - window.innerHeight
      const scrolled = -rect.top
      const progress = Math.max(0, Math.min(scrolled / sectionHeight, 1))
      const frameIndex = Math.min(Math.floor(progress * TOTAL_FRAMES), TOTAL_FRAMES - 1)

      if (frameIndex !== currentFrameRef.current) {
        currentFrameRef.current = frameIndex
        cancelAnimationFrame(rafRef.current)
        rafRef.current = requestAnimationFrame(() => drawFrame(frameIndex))
      }
    }

    const frames: HTMLImageElement[] = []
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image()
      img.src = `/sequence/frame-${String(i + 1).padStart(3, '0')}.jpg`
      if (i === 0) img.onload = () => drawFrame(0)
      frames.push(img)
    }
    framesRef.current = frames

    const onResize = () => {
      setSize()
      drawFrame(currentFrameRef.current)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <section ref={sectionRef} style={{ height: '500vh' }} className="relative">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
        <div className="absolute inset-0 flex flex-col justify-end p-10 pb-14 pointer-events-none">
          <p className="text-white/40 text-xs tracking-[0.35em] uppercase">
            Role para explorar
          </p>
        </div>
      </div>
    </section>
  )
}
