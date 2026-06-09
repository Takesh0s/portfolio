import { useEffect, useState } from 'react'
import s from './Nav.module.css'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav className={`${s.nav} ${scrolled ? s.scrolled : ''}`}>
      <a href="#hero" className={s.logo} data-hover>LP.</a>
      <div className={s.links}>
        <a href="#about"    data-hover>Sobre</a>
        <a href="#projects" data-hover>Projetos</a>
        <a href="#contact"  data-hover>Contato</a>
      </div>
    </nav>
  )
}
