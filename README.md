# portfolio — Luiz Phillipe de Souza Santos

Portfólio pessoal desenvolvido em React 18 + Vite 5 + CSS Modules.
Design dark editorial com tipografia Cormorant Garamond, cursor customizado com inércia
e preview flutuante de projetos no hover — referenciado em dennissnellenberg.com.

> Luiz Phillipe de Souza Santos — Engenheiro de Software · Brasília, DF
> Universidade Católica de Brasília

---

## Stack

| Camada      | Tecnologia                          |
|-------------|-------------------------------------|
| Framework   | React 18                            |
| Build tool  | Vite 5                              |
| Estilização | CSS Modules + variáveis CSS nativas |
| Fontes      | Cormorant Garamond · JetBrains Mono · Outfit (Google Fonts) |
| Deploy      | Vercel — auto-deploy on push to main |

---

## Arquitetura

```
portfolio/
├── index.html
├── vite.config.js
├── vercel.json
├── src/
│   ├── index.css                   # tokens globais, reset, scrollbar, selection
│   ├── data.js                     # projetos, skills e dados de contato — edite aqui
│   ├── App.jsx                     # raiz: monta todas as seções
│   ├── main.jsx                    # entry point React
│   └── components/
│       ├── Cursor.jsx              # cursor customizado: dot âmbar + ring com inércia (rAF)
│       ├── Cursor.module.css
│       ├── Nav.jsx                 # navbar fixa com blur ao scrollar (IntersectionObserver)
│       ├── Nav.module.css
│       ├── Hero.jsx                # hero: texto fantasma, animações de entrada escalonadas
│       ├── Hero.module.css
│       ├── About.jsx               # bio, stats grid 2×2, skill tags
│       ├── About.module.css
│       ├── Projects.jsx            # lista de projetos + preview flutuante no hover
│       ├── Projects.module.css
│       ├── Contact.jsx             # seção de contato: e-mail, LinkedIn, GitHub
│       ├── Contact.module.css
│       ├── Footer.jsx
│       ├── Footer.module.css
│       └── useReveal.js            # hook IntersectionObserver para reveal por scroll
```

---

## Design System

| Token              | Valor      | Uso                                  |
|--------------------|------------|--------------------------------------|
| `--bg`             | `#0b0b09`  | fundo base                           |
| `--bg2`            | `#111110`  | superfície secundária                |
| `--bg3`            | `#191917`  | preview flutuante, hover             |
| `--amber`          | `#c8933a`  | acento principal — títulos em italic, CTA, cursor |
| `--amber-light`    | `#e8b060`  | hover states                         |
| `--amber-dim`      | `rgba(200,147,58,0.10)` | fundo hover nos itens de projeto |
| `--text`           | `#ede8df`  | texto primário                       |
| `--text2`          | `#8a857c`  | texto secundário, descrições         |
| `--text3`          | `#38362f`  | texto fantasma, numeração, separadores |
| `--border`         | `#1e1e1b`  | bordas padrão                        |
| `--border2`        | `#2c2c28`  | bordas em hover / skill tags         |
| `--serif`          | Cormorant Garamond | display, títulos de seção    |
| `--mono`           | JetBrains Mono | body, labels, nav, tags          |
| `--sans`           | Outfit     | subtítulos, botão CTA                |

---

## Rodando localmente

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # bundle de produção em /dist
npm run preview    # serve o /dist localmente
```

---

## Deploy

O projeto está configurado para Vercel via `vercel.json`.
Qualquer `git push main` dispara rebuild e deploy automático.

```
Build command:  npm run build
Output dir:     dist
Framework:      Vite (detectado automaticamente)
```

---

## Adicionando ou editando projetos

Edite o array `PROJECTS` em `src/data.js`. Cada entrada aceita:

| Campo     | Tipo     | Descrição                                             |
|-----------|----------|-------------------------------------------------------|
| `id`      | string   | identificador único                                   |
| `num`     | string   | número exibido na lista ("01", "02"…)                 |
| `name`    | string   | nome do projeto                                       |
| `tagline` | string   | subtítulo curto — aparece no preview flutuante        |
| `desc`    | string   | descrição completa — exibida na lista                 |
| `tags`    | string[] | tecnologias usadas                                    |
| `url`     | string   | link do GitHub ou do deploy                           |
| `color`   | string   | cor hex de acento do preview flutuante                |

---

## Autor

| Nome                        | GitHub                                         | LinkedIn |
|-----------------------------|------------------------------------------------|----------|
| Luiz Phillipe de Souza Santos | [@Takesh0s](https://github.com/Takesh0s)     | [luiz-phillipe-499078203](https://www.linkedin.com/in/luiz-phillipe-499078203/) |