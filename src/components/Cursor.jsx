import { useEffect, useRef } from 'react'

export default function Cursor() {
  const dotRef  = useRef(null)
  const ringRef = useRef(null)
  const mouse   = useRef({ x: 0, y: 0 })
  const ring    = useRef({ x: 0, y: 0 })
  const hovered = useRef(false)
  const raf     = useRef(null)

  useEffect(() => {
    const onMove = (e) => {
      mouse.current.x = e.clientX
      mouse.current.y = e.clientY
      if (dotRef.current) {
        dotRef.current.style.transform =
          `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`
      }
    }

    const animate = () => {
      ring.current.x += (mouse.current.x - ring.current.x) * 0.1
      ring.current.y += (mouse.current.y - ring.current.y) * 0.1
      if (ringRef.current) {
        const size = hovered.current ? 56 : 36
        ringRef.current.style.transform =
          `translate(${ring.current.x - size / 2}px, ${ring.current.y - size / 2}px)`
        ringRef.current.style.width  = size + 'px'
        ringRef.current.style.height = size + 'px'
      }
      raf.current = requestAnimationFrame(animate)
    }

    const onEnter = () => { hovered.current = true }
    const onLeave = () => { hovered.current = false }

    const addHoverListeners = () => {
      document.querySelectorAll('a, button, [data-hover]').forEach(el => {
        el.addEventListener('mouseenter', onEnter)
        el.addEventListener('mouseleave', onLeave)
      })
    }

    window.addEventListener('mousemove', onMove)
    raf.current = requestAnimationFrame(animate)

    // Wait for DOM then attach listeners
    setTimeout(addHoverListeners, 300)

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf.current)
    }
  }, [])

  return (
    <>
      <div ref={dotRef}  style={styles.dot}  aria-hidden="true" />
      <div ref={ringRef} style={styles.ring} aria-hidden="true" />
    </>
  )
}

const styles = {
  dot: {
    position: 'fixed',
    top: 0, left: 0,
    width: 8, height: 8,
    borderRadius: '50%',
    background: 'var(--amber)',
    pointerEvents: 'none',
    zIndex: 9999,
    transition: 'transform 0.06s linear',
    mixBlendMode: 'difference',
  },
  ring: {
    position: 'fixed',
    top: 0, left: 0,
    width: 36, height: 36,
    borderRadius: '50%',
    border: '1px solid var(--amber)',
    pointerEvents: 'none',
    zIndex: 9998,
    opacity: 0.55,
    transition: 'width 0.3s ease, height 0.3s ease, opacity 0.2s ease',
  },
}
