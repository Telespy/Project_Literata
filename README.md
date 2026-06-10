# LITERATA — Frontend

Plataforma que conecta **autores** (escrevem obras), **literatas** (lapidam textos:
revisão, ortografia, formatação, diagramação) e **leitores** (descobrem obras).

Construído com **Next.js 16** (App Router + Turbopack), **React 19** e **Tailwind CSS v4**.
A identidade visual usa as cores da bandeira do Brasil: **verde, amarelo, azul e branco**.

> Projeto **somente frontend**. Não há backend/banco real: os dados são mockados
> em memória (`src/lib/mock-data.ts`). Usuários cadastrados em tempo de execução
> persistem até o servidor reiniciar.

## Como rodar

Pré-requisitos: **Node.js 20.9+** (testado em Node 24).

Rodar estes comandos no terminal (para abrir terminal, utilize o comando ctrl + ')

```bash
cd frontend
npm install        # se ainda não tiver instalado as dependências
npm run dev        # ambiente de desenvolvimento -> http://localhost:3000
```

Build de produção:

```bash
npm run build
npm run start      # serve o build de produção
```

## Contas de demonstração

Use-as na tela de **Entrar** (`/auth/login`). Senha de todas: `Senha123`.

| Tipo     | E-mail                    |
| -------- | ------------------------- |
| Leitor   | `leitor@literata.com`   |
| Autor    | `autor@literata.com`    |
| Literata | `literata@literata.com` |

Você também pode **criar uma conta nova** em `/auth/register` e escolher o papel
(leitor, literata ou autor) — cada papel abre um painel diferente em `/dashboard`.

## Estrutura

```
src/
  app/
    page.tsx                 # Home (pública)
    obras/                   # Lista + detalhe de obras (público)
    literatas/               # Diretório + serviços + detalhe (público)
    autores/                 # Diretório + detalhe de autores (público)
    sobre/                   # Sobre (público)
    auth/login | register/   # Autenticação (seleção de papel no cadastro)
    dashboard/               # Painel protegido, conteúdo por papel
    api/                     # Route Handlers (auth, obras, literatas, servicos, autores)
  components/                # Header, Footer, cards e UI; dashboards/ por papel
  context/AuthContext.tsx    # Sessão no cliente
  lib/                       # types, mock-data, auth (hash/HMAC), session, format
  proxy.ts                   # Proteção de rotas (antigo "middleware" do Next 16)
```

## Páginas públicas vs. protegidas

- **Públicas** (sem login): home, `/obras`, `/obras/[id]`, `/literatas`,
  `/literatas/[id]`, `/autores`, `/autores/[id]`, `/sobre`, login e cadastro.
- **Protegidas**: `/dashboard` (exige sessão; `proxy.ts` redireciona para o login).

## Segurança (nível demonstração)

- Senhas com **hash scrypt + salt** (`node:crypto`), nunca em texto puro.
- Sessão em **cookie httpOnly + SameSite=Lax**, com **token assinado via HMAC-SHA256**
  (token adulterado é rejeitado).
- **Validação** de entrada no cliente e no servidor (e-mail, senha, papel).
- Login com **mensagem genérica** (não revela se o e-mail existe).
- **Defesa em profundidade**: além do `proxy.ts`, o `/dashboard` revalida a sessão no servidor.
- **Cabeçalhos de segurança** (CSP, X-Frame-Options, X-Content-Type-Options,
  Referrer-Policy, Permissions-Policy) em `next.config.ts`.

Em produção, o segredo da sessão deve vir de `LITERATA_SESSION_SECRET` e o
armazenamento deve ser um backend/banco real.
