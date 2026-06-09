import { useEffect, useRef } from 'react'
import { SKILLS } from '../data.js'
import s from './About.module.css'

function RevealEl({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            el.style.opacity = '1'
            el.style.transform = 'translateY(0)'
          }, delay)
          obs.unobserve(el)
        }
      },
      { threshold: 0.1 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [delay])
  return (
    <div ref={ref} className={className}
      style={{ opacity: 0, transform: 'translateY(36px)', transition: 'opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1)' }}>
      {children}
    </div>
  )
}

const STATS = [
  { num: '5+',  label: 'Projetos completos entregues' },
  { num: '92%', label: 'Acurácia — Naive Bayes / Fuzzy' },
  { num: '3',   label: 'Apps em produção com usuários reais' },
  { num: '∞',   label: 'Commits de madrugada' },
]

export default function About() {
  return (
    <section id="about" className={s.about}>
      <div className={s.left}>
        <RevealEl>
          <p className={s.label}>Sobre</p>
          <h2 className={s.headline}>
            Engenheiro por<br />
            formação. <em>Builder</em><br />
            por vocação.
          </h2>
        </RevealEl>
        <RevealEl delay={120}>
          <p className={s.text}>
            Estudante de Engenharia de Software na UCB, com experiência prática em sistemas
            web completos — desde APIs REST com Spring Boot e autenticação JWT até interfaces
            React empacotadas com Capacitor para mobile e desktop.
          </p>
          <p className={s.text}>
            Trabalho com foco em soluções institucionais e de dados, sempre com documentação
            rigorosa, arquitetura pensada e entrega que funciona de verdade.
          </p>
        </RevealEl>
        <RevealEl delay={200}>
          <div className={s.stackBlock}>
            <p className={s.stackLabel}>Stack principal</p>
            <div className={s.tags}>
              {SKILLS.map(skill => (
                <span key={skill} className={s.tag} data-hover>{skill}</span>
              ))}
            </div>
          </div>
        </RevealEl>
      </div>

      <div className={s.right}>
        <RevealEl delay={80}>
          <div className={s.statsGrid}>
            {STATS.map((stat, i) => (
              <div key={i} className={s.statBox} data-hover>
                <div className={s.statNum}>{stat.num}</div>
                <div className={s.statLabel}>{stat.label}</div>
              </div>
            ))}
          </div>
        </RevealEl>
      </div>
    </section>
  )
}
