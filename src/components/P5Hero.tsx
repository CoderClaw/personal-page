import { useEffect, useRef } from 'react'
import p5 from 'p5'

const P5Hero = () => {
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!containerRef.current) {
      return
    }

    const sketch = (p: p5) => {
      let time = 0

      const drawGrid = (width: number, height: number) => {
        p.stroke(90, 160, 255, 30)
        p.strokeWeight(1)
        const step = 24
        for (let x = 0; x <= width; x += step) {
          p.line(x, 0, x, height)
        }
        for (let y = 0; y <= height; y += step) {
          p.line(0, y, width, y)
        }
      }

      p.setup = () => {
        const width = containerRef.current?.clientWidth ?? 320
        const height = containerRef.current?.clientHeight ?? 180
        p.createCanvas(width, height)
        p.pixelDensity(2)
      }

      p.windowResized = () => {
        const width = containerRef.current?.clientWidth ?? 320
        const height = containerRef.current?.clientHeight ?? 180
        p.resizeCanvas(width, height)
      }

      p.draw = () => {
        const width = p.width
        const height = p.height
        p.clear()
        drawGrid(width, height)

        p.noFill()
        p.stroke(0, 210, 255, 120)
        p.strokeWeight(2)
        p.beginShape()
        for (let x = 0; x <= width; x += 12) {
          const y = height / 2 + p.sin((x + time) * 0.02) * 18
          p.vertex(x, y)
        }
        p.endShape()

        p.stroke(140, 255, 214, 120)
        p.strokeWeight(1)
        for (let i = 0; i < 18; i += 1) {
          const x = (time * 0.6 + i * 40) % width
          const y = (height * 0.25) + p.sin((time + i * 24) * 0.03) * 20
          p.line(x, y, x + 12, y + 6)
        }

        p.fill(0, 210, 255, 160)
        p.noStroke()
        for (let i = 0; i < 50; i += 1) {
          const x = p.random(width)
          const y = p.random(height)
          p.circle(x, y, p.random(1, 2))
        }

        time += 1
      }
    }

    const instance = new p5(sketch, containerRef.current)
    return () => {
      instance.remove()
    }
  }, [])

  return <div className="p5-hero" ref={containerRef} aria-hidden="true" />
}

export default P5Hero
