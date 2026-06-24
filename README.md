# App Aluno — React

Portabilidade do App Aluno (HTML/CSS/JS) para uma SPA em React, com Vite, React Router, Context API e consumo de API. Trabalho N3 — Front-end (SATC).

## Como rodar

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173`. O login aceita qualquer usuário/senha (não há back-end).

## Páginas

- `/login` — Login
- `/recuperar-senha` — Recuperar senha
- `/nova-senha` — Nova senha
- `/cadastro` — Cadastro, passo 1 (CPF)
- `/cadastro/dados` — Cadastro, passo 2 (dados pessoais)
- `/cadastro-finalizado` — Confirmação de cadastro
- `/dashboard` — Painel do aluno (protegida)
- `/disciplinas` — Lista de disciplinas (protegida)
- `/perfil` — Dados do usuário via Context API (protegida)
- `/tutoria` — Consumo de API externa, três estados: carregando / erro / dados (protegida)

Rotas protegidas redirecionam para `/login` se não houver usuário logado.

## Dica para testar o card do GitHub no Dashboard

O Dashboard busca um perfil do GitHub usando o nome de usuário digitado no login.

- Para ver o estado de **sucesso**: faça login com um usuário real do GitHub, ex. `torvalds`.
- Para ver o estado de **erro**: faça login com qualquer outro nome.

## Estrutura

```
src/
├── componentes/  # Botao, CampoTexto, Cartao, BarraLateral, Cabecalho, CartaoDisciplina, EstruturaPagina, RotaProtegida...
├── paginas/      # Telas/rotas
├── contexto/     # UsuarioContext (Context API)
├── servicos/     # githubService, tutorIAService (fetch)
├── dados/        # disciplinas.js (lista local)
├── utilitarios/  # validators.js
├── App.jsx
├── main.jsx
└── index.css
```

## Tecnologias

- React 18 + Vite 5
- React Router DOM 6 (`BrowserRouter`, `Routes`, `Route`, `NavLink`, `useNavigate`)
- Context API (dados do usuário compartilhados entre Sidebar, Dashboard e Perfil)
- lucide-react (ícones)
- Fetch com `try/catch/finally` e checagem de `res.ok` (GitHub API e Advice Slip API)
