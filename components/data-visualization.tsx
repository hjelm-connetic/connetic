"use client"

import { useEffect, useRef } from "react"

// Connetic brand colors
const BRAND_TEAL = { r: 42, g: 164, b: 193 }      // #2aa4c1
const BRAND_GREEN = { r: 61, g: 182, b: 136 }     // #3db688
const BRAND_LIME = { r: 108, g: 207, b: 102 }     // #6ccf66

export function DataVisualization() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas size
    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      const rect = canvas.getBoundingClientRect()
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      ctx.scale(dpr, dpr)
    }
    resize()
    window.addEventListener("resize", resize)

    // Animation parameters
    let animationId: number
    let time = 0

    // Helper to interpolate between brand colors
    const getGradientColor = (t: number, opacity: number) => {
      const colors = [BRAND_TEAL, BRAND_GREEN, BRAND_LIME]
      const idx = Math.floor(t * (colors.length - 1))
      const nextIdx = Math.min(idx + 1, colors.length - 1)
      const localT = (t * (colors.length - 1)) - idx
      
      const r = Math.round(colors[idx].r + (colors[nextIdx].r - colors[idx].r) * localT)
      const g = Math.round(colors[idx].g + (colors[nextIdx].g - colors[idx].g) * localT)
      const b = Math.round(colors[idx].b + (colors[nextIdx].b - colors[idx].b) * localT)
      
      return `rgba(${r}, ${g}, ${b}, ${opacity})`
    }

    // Draw concentric circles with data points
    const draw = () => {
      const { width, height } = canvas.getBoundingClientRect()
      ctx.clearRect(0, 0, width, height)

      const centerX = width / 2
      const centerY = height / 2
      const maxRadius = Math.min(width, height) * 0.35

      // Draw large soft background circle with lime tint
      const bgGradient = ctx.createRadialGradient(
        centerX, centerY, 0,
        centerX, centerY, maxRadius * 1.3
      )
      bgGradient.addColorStop(0, `rgba(${BRAND_LIME.r}, ${BRAND_LIME.g}, ${BRAND_LIME.b}, 0.08)`)
      bgGradient.addColorStop(0.7, `rgba(${BRAND_LIME.r}, ${BRAND_LIME.g}, ${BRAND_LIME.b}, 0.03)`)
      bgGradient.addColorStop(1, "transparent")
      
      ctx.beginPath()
      ctx.arc(centerX, centerY, maxRadius * 1.3, 0, Math.PI * 2)
      ctx.fillStyle = bgGradient
      ctx.fill()

      // Draw multiple orbit rings - more prominent
      const rings = [0.3, 0.5, 0.7, 0.9, 1.0]
      
      rings.forEach((ringScale, ringIndex) => {
        const radius = maxRadius * ringScale
        const segments = 120
        const opacity = 0.25 + (ringIndex * 0.08)
        const colorT = ringIndex / (rings.length - 1)

        // Draw ring with brand color gradient - increased opacity
        ctx.beginPath()
        for (let i = 0; i <= segments; i++) {
          const angle = (i / segments) * Math.PI * 2
          const x = centerX + Math.cos(angle) * radius
          const y = centerY + Math.sin(angle) * radius
          
          if (i === 0) {
            ctx.moveTo(x, y)
          } else {
            ctx.lineTo(x, y)
          }
        }
        ctx.strokeStyle = getGradientColor(colorT, opacity)
        ctx.lineWidth = 1.5
        ctx.stroke()
      })

      // Draw animated data points on rings with brand colors - larger and brighter
      const dataPoints = [
        { ring: 0.5, speed: 0.3, size: 5, colorT: 0 },
        { ring: 0.7, speed: -0.2, size: 4, colorT: 0.25 },
        { ring: 0.9, speed: 0.15, size: 6, colorT: 0.5 },
        { ring: 0.3, speed: -0.4, size: 4, colorT: 0.75 },
        { ring: 1.0, speed: 0.1, size: 5, colorT: 1 },
      ]

      dataPoints.forEach((point) => {
        const radius = maxRadius * point.ring
        const angle = time * point.speed
        const x = centerX + Math.cos(angle) * radius
        const y = centerY + Math.sin(angle) * radius

        // Glow effect - more prominent
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, point.size * 4)
        gradient.addColorStop(0, getGradientColor(point.colorT, 1.0))
        gradient.addColorStop(0.4, getGradientColor(point.colorT, 0.4))
        gradient.addColorStop(1, "transparent")

        ctx.beginPath()
        ctx.arc(x, y, point.size * 4, 0, Math.PI * 2)
        ctx.fillStyle = gradient
        ctx.fill()

        // Core point - brighter
        ctx.beginPath()
        ctx.arc(x, y, point.size, 0, Math.PI * 2)
        ctx.fillStyle = getGradientColor(point.colorT, 1)
        ctx.fill()
      })

      // Draw connecting lines between nearby points
      ctx.strokeStyle = `rgba(${BRAND_TEAL.r}, ${BRAND_TEAL.g}, ${BRAND_TEAL.b}, 0.1)`
      ctx.lineWidth = 1
      
      dataPoints.forEach((point, i) => {
        const radius1 = maxRadius * point.ring
        const angle1 = time * point.speed
        const x1 = centerX + Math.cos(angle1) * radius1
        const y1 = centerY + Math.sin(angle1) * radius1

        dataPoints.forEach((point2, j) => {
          if (i >= j) return
          const radius2 = maxRadius * point2.ring
          const angle2 = time * point2.speed
          const x2 = centerX + Math.cos(angle2) * radius2
          const y2 = centerY + Math.sin(angle2) * radius2

          const distance = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2)
          if (distance < 150) {
            ctx.beginPath()
            ctx.moveTo(x1, y1)
            ctx.lineTo(x2, y2)
            ctx.stroke()
          }
        })
      })

      // Center hub with brand teal
      const hubGradient = ctx.createRadialGradient(
        centerX, centerY, 0,
        centerX, centerY, 30
      )
      hubGradient.addColorStop(0, `rgba(${BRAND_TEAL.r}, ${BRAND_TEAL.g}, ${BRAND_TEAL.b}, 0.4)`)
      hubGradient.addColorStop(1, "transparent")
      
      ctx.beginPath()
      ctx.arc(centerX, centerY, 30, 0, Math.PI * 2)
      ctx.fillStyle = hubGradient
      ctx.fill()

      ctx.beginPath()
      ctx.arc(centerX, centerY, 8, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(${BRAND_TEAL.r}, ${BRAND_TEAL.g}, ${BRAND_TEAL.b}, 0.9)`
      ctx.fill()

      time += 0.01
      animationId = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      window.removeEventListener("resize", resize)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full max-w-3xl max-h-3xl opacity-40"
      style={{ width: "100%", height: "100%" }}
    />
  )
}
