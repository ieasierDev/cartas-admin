# Cartas com IA — Painel Administrativo

Painel de administração separado do SaaS "Cartas com IA". O fluxo do usuário final (escrita, compra, acompanhamento) fica no `cartas-web`. Este repositório (`cartas-admin`) contém apenas a interface de gestão para administradores da plataforma.

## Pré-requisitos

- Node.js 22+
- A API `cartas-api` rodando (local ou no Render)

## Como rodar localmente

```bash
npm install
npm run dev
```

A aplicação sobe em `http://localhost:5174`.

## Variáveis de ambiente

Copie `.env.example` para `.env` e ajuste se necessário:

```
VITE_API_URL=http://localhost:3001/api
```

## Deploy na Vercel

- Projeto próprio na Vercel (subdomínio próprio, ex.: `admin.cartas...` — configurar nas variáveis de ambiente do projeto Vercel a `VITE_API_URL` apontando para a API em produção).
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

## Acesso e RBAC

- Rota de login: `/login` (pública)
- Troca de senha obrigatória no primeiro acesso: `/change-password`
- Apenas usuários com `role === 'admin'` acessam o painel
- Operadores e clientes são redirecionados para tela de "Acesso restrito"

## Estrutura de pastas

```
src/
├── components/       # Componentes compartilhados (Layout, ProtectedRoute)
├── context/          # AuthContext (estado de autenticação)
├── lib/              # Cliente API tipado (api.ts)
├── pages/            # Páginas do painel
│   ├── Login.tsx
│   ├── ChangePassword.tsx
│   ├── Dashboard.tsx
│   ├── Letters.tsx
│   ├── LetterDetail.tsx
│   ├── Orders.tsx
│   ├── OrderDetail.tsx
│   ├── Production.tsx
│   ├── Inventory.tsx
│   ├── Users.tsx
│   ├── Blog.tsx
│   └── Settings.tsx
├── App.tsx           # Rotas e providers
├── main.tsx          # Entry point
└── index.css         # Estilos globais + Tailwind
```
