import s from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={s.footer}>
      <span className={s.copy}>© 2026 Luiz Phillipe de Souza Santos</span>
      <a href="#hero" className={s.back} data-hover>↑ Topo</a>
    </footer>
  )
}
