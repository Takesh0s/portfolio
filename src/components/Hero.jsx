import s from './Hero.module.css'

export default function Hero() {
  return (
    <section id="hero" className={s.hero}>
      <div className={s.ghost} aria-hidden="true">LP</div>

      <div className={s.content}>
        <p className={s.eyebrow}>
          <span className={s.eyebrowLine} />
          Luiz Phillipe — Software Engineer · Brasília, BR
        </p>

        <h1 className={s.title}>
          Sistemas que<br />
          <em>resolvem</em><br />
          problemas reais.
        </h1>

        <p className={s.sub}>
          Full Stack do backend ao deploy — Spring Boot, React e Machine Learning
          aplicados onde fazem diferença.
        </p>

        <div className={s.actions}>
          <a href="#projects" className={s.cta} data-hover>
            Ver projetos
            <span className={s.ctaArrow}>↓</span>
          </a>
          <span className={s.scroll} aria-hidden="true">
            <span className={s.scrollLine} />
            scroll
          </span>
        </div>
      </div>

      <div className={s.bottomLine} aria-hidden="true" />
    </section>
  )
}
