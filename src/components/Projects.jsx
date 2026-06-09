import { useRef, useEffect, useState } from 'react'
import { PROJECTS } from '../data.js'
import s from './Projects.module.css'

// ── Floating preview that follows the cursor ────────────────────────────────
function FloatingPreview({ project, visible, x, y }) {
  if (!project) return null
  return (
    <div
      className={`${s.preview} ${visible ? s.previewVisible : ''}`}
      style={{ transform: `translate(${x + 24}px, ${y - 80}px)` }}
      aria-hidden="true"
    >
      <div className={s.previewInner} style={{ background: project.color + '22', borderColor: project.color + '44' }}>
        <div className={s.previewTag} style={{ color: project.color }}>
          {project.num}
        </div>
        <div className={s.previewName}>{project.name}</div>
        <div className={s.previewTagline}>{project.tagline}</div>
        <div className={s.previewStack}>
          {project.tags.slice(0, 3).map(t => (
            <span key={t} className={s.previewPill} style={{ color: project.color, borderColor: project.color + '44' }}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Single project row ───────────────────────────────────────────────────────
function ProjectItem({ project, onEnter, onLeave }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = '1'
          el.style.transform = 'translateY(0)'
          obs.unobserve(el)
        }
      },
      { threshold: 0.08 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <a
      ref={ref}
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className={s.item}
      style={{ opacity: 0, transform: 'translateY(36px)', transition: 'opacity 0.85s cubic-bezier(0.16,1,0.3,1), transform 0.85s cubic-bezier(0.16,1,0.3,1)' }}
      onMouseEnter={() => onEnter(project)}
      onMouseLeave={onLeave}
      data-hover
    >
      <span className={s.itemNum}>{project.num}</span>
      <div className={s.itemBody}>
        <h3 className={s.itemName}>{project.name}</h3>
        <p className={s.itemDesc}>{project.desc}</p>
        <div className={s.itemTags}>
          {project.tags.map(t => (
            <span key={t} className={s.itemTag}>{t}</span>
          ))}
        </div>
      </div>
      <span className={s.arrow} aria-hidden="true">↗</span>
    </a>
  )
}

// ── Section ──────────────────────────────────────────────────────────────────
export default function Projects() {
  const [hovered, setHovered]   = useState(null)
  const [pos, setPos]           = useState({ x: 0, y: 0 })
  const [visible, setVisible]   = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    const onMove = (e) => setPos({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  const handleEnter = (project) => {
    clearTimeout(timerRef.current)
    setHovered(project)
    timerRef.current = setTimeout(() => setVisible(true), 40)
  }

  const handleLeave = () => {
    setVisible(false)
    timerRef.current = setTimeout(() => setHovered(null), 320)
  }

  return (
    <section id="projects" className={s.section}>
      <FloatingPreview project={hovered} visible={visible} x={pos.x} y={pos.y} />

      <div className={s.header}>
        <div>
          <p className={s.label}>Projetos selecionados</p>
          <h2 className={s.title}>O que foi construído.</h2>
        </div>
        <span className={s.count} aria-hidden="true">0{PROJECTS.length}</span>
      </div>

      <div className={s.list}>
        {PROJECTS.map(p => (
          <ProjectItem
            key={p.id}
            project={p}
            onEnter={handleEnter}
            onLeave={handleLeave}
          />
        ))}
      </div>
    </section>
  )
}
