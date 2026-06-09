# portfolio-luiz-phillipe

Portfólio pessoal — dark editorial com cursor customizado e preview flutuante de projetos.

```
Tech stack: React 18 + Vite 5 + CSS Modules
Deploy:     Vercel (auto-deploy on push to main)
```

## Arquitetura

```
src/
├── index.css              # tokens globais, reset, scrollbar
├── data.js                # projetos, skills e contato — edite aqui
├── App.jsx                # raiz: monta as seções
└── components/
    ├── Cursor.jsx          # cursor customizado com ring e inércia
    ├── Nav.jsx             # navbar fixa com blur ao scrollar
    ├── Hero.jsx            # hero com texto fantasma e animações de entrada
    ├── About.jsx           # bio + stats grid + skill tags
    ├── Projects.jsx        # lista de projetos com preview flutuante (hover)
    ├── Contact.jsx         # seção de contato minimalista
    └── Footer.jsx          # rodapé simples
```

## Setup local

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # gera /dist
npm run preview    # preview do build final
```

## Deploy na Vercel

1. Crie um repositório no GitHub e faça push deste projeto
2. Acesse https://vercel.com e conecte o repositório
3. Framework: **Vite** (detectado automaticamente)
4. Build command: `npm run build`  |  Output dir: `dist`
5. Clique em Deploy — pronto

Auto-deploy ativado em cada `git push main`.

## Atualizar projetos

Edite `src/data.js` — array `PROJECTS`. Cada projeto aceita:

| Campo    | Descrição                                          |
|----------|----------------------------------------------------|
| id       | identificador único (string)                       |
| num      | número exibido ("01", "02"…)                       |
| name     | nome do projeto                                    |
| tagline  | subtítulo curto (aparece no preview flutuante)     |
| desc     | descrição completa (exibida na lista)              |
| tags     | array de strings com tecnologias                   |
| url      | link do GitHub ou deploy                           |
| color    | cor de acento do preview (hex)                     |

## Domínio personalizado (opcional)

Compre em Namecheap / Porkbun (mais baratos que GoDaddy).
Sugestões: `luizphillipe.dev` · `luizphillipe.com.br` · `lpsantos.dev`
Na Vercel: Settings → Domains → Add Domain.
