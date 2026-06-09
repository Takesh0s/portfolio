// ── PROJECT DATA ─────────────────────────────────────────────────────────────
// Curated from: RollCore, Sistema-Bussola, academic-dropout-risk-ml-fuzzy,
//               fintrack-personal (Controla), DF-Turismos + Invest-Gov

export const PROJECTS = [
  {
    id: 'rollcore',
    num: '01',
    name: 'RollCore',
    tagline: 'Plataforma full stack para RPG de mesa',
    desc: 'Backend REST em Spring Boot 3 com JWT e rolagem criptograficamente segura via SecureRandom. Frontend React + TypeScript empacotado com Capacitor para Android, iOS e Steam. CI/CD completo com GitHub Actions e deploy automatizado no Render.',
    tags: ['React', 'TypeScript', 'Spring Boot 3', 'PostgreSQL', 'Docker', 'Capacitor', 'JWT', 'GitHub Actions'],
    url: 'https://github.com/Takesh0s/RollCore',
    color: '#8b6914',
  },
  {
    id: 'bussola',
    num: '02',
    name: 'Sistema Bússola',
    tagline: 'Gestão administrativa em produção',
    desc: 'Sistema real para clubes de Desbravadores da Divisão Sul-Americana. Módulos de conselheiros, unidades, mensalidades, caixa e patrimônio — com geração de 6 tipos de relatório em PDF. Autenticação Google OAuth, banco PostgreSQL via Supabase, deploy ativo na Vercel.',
    tags: ['JavaScript', 'Supabase', 'PostgreSQL', 'jsPDF', 'Google OAuth', 'Vercel'],
    url: 'https://github.com/Takesh0s/Sistema-Bussola',
    color: '#2a6e4a',
  },
  {
    id: 'ml-fuzzy',
    num: '03',
    name: 'Risco de Evasão Acadêmica',
    tagline: 'Machine Learning + Lógica Fuzzy',
    desc: 'Pipeline integrado de ML + inferência fuzzy para estimar risco de abandono universitário. Naive Bayes com 92,1% de acurácia alimenta um sistema Mamdani que gera score 0–100 com rótulo linguístico (Baixo / Médio / Alto / Crítico) interpretável por gestores sem background técnico.',
    tags: ['Python', 'scikit-learn', 'scikit-fuzzy', 'Naive Bayes', 'Fuzzy Mamdani', 'Google Colab'],
    url: 'https://github.com/Takesh0s/academic-dropout-risk-ml-fuzzy',
    color: '#5a3a8e',
  },
  {
    id: 'fintrack',
    num: '04',
    name: 'Controla',
    tagline: 'App de finanças com usuários reais',
    desc: 'App de finanças pessoais com Google OAuth, Supabase como backend e deploy na Vercel — em uso ativo pela comunidade da igreja. Sistema de temas com 6 paletas × 3 modos de brilho. Migrado de HTML/CSS puro para Vite multi-page app com arquitetura modular.',
    tags: ['Vite', 'JavaScript', 'Supabase', 'Google OAuth', 'Vercel', 'Multi-page App'],
    url: 'https://github.com/Takesh0s/fintrack-personal',
    color: '#1a5c7a',
  },
  {
    id: 'df-gov',
    num: '05',
    name: 'DF Turismos & Invest-Gov',
    tagline: 'Interfaces institucionais para o setor público',
    desc: 'Dois projetos de interface para o Distrito Federal — um portal de turismo institucional e um painel de atração de investimentos governamentais. Foco em acessibilidade, comunicação clara de dados públicos e identidade visual alinhada à marca GDF.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Acessibilidade', 'Setor Público', 'GDF'],
    url: 'https://github.com/Takesh0s/DF-Turismos',
    color: '#7a3a1a',
  },
]

export const SKILLS = [
  'Java', 'Spring Boot', 'React', 'TypeScript', 'Python',
  'PostgreSQL', 'Docker', 'Supabase', 'GitHub Actions',
  'Playwright', 'Machine Learning', 'Lógica Fuzzy', 'REST API', 'JWT',
]

export const CONTACT = {
  email: 'luizphillipedf83@gmail.com',
  linkedin: 'https://www.linkedin.com/in/luiz-phillipe-499078203/',
  github: 'https://github.com/Takesh0s',
}
