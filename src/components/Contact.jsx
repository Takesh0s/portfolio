import { useRef, useEffect } from 'react'
import { CONTACT } from '../data.js'
import s from './Contact.module.css'

function RevealEl({ children, delay = 0 }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => { el.style.opacity = '1'; el.style.transform = 'translateY(0)' }, delay)
          obs.unobserve(el)
        }
      },
      { threshold: 0.1 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [delay])
  return (
    <div ref={ref} style={{ opacity: 0, transform: 'translateY(36px)', transition: 'opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1)' }}>
      {children}
    </div>
  )
}

export default function Contact() {
  return (
    <section id="contact" className={s.section}>
      <div className={s.inner}>
        <RevealEl>
          <p className={s.label}>Vamos conversar</p>
          <h2 className={s.headline}>
            Próximo<br /><em>projeto?</em>
          </h2>
        </RevealEl>

        <RevealEl delay={120}>
          <p className={s.desc}>
            Aberto a oportunidades, freelas e colaborações interessantes.
            Se você tem um problema pra resolver, me manda uma mensagem.
          </p>
        </RevealEl>

        <RevealEl delay={220}>
          <div className={s.links}>
            <a href={`mailto:${CONTACT.email}`} className={s.link} data-hover>
              <span className={s.linkLabel}>E-mail</span>
              <span className={s.linkVal}>{CONTACT.email}</span>
            </a>
            <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className={s.link} data-hover>
              <span className={s.linkLabel}>LinkedIn</span>
              <span className={s.linkVal}>Luiz Phillipe</span>
            </a>
            <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" className={s.link} data-hover>
              <span className={s.linkLabel}>GitHub</span>
              <span className={s.linkVal}>Takesh0s</span>
            </a>
          </div>
        </RevealEl>
      </div>
    </section>
  )
}
