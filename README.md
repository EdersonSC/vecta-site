# VECTA Consultoria — Site Institucional

Site institucional da VECTA Consultoria, migrado do Base44 para GitHub Pages.

## Tecnologias

- React 18 + Vite
- Tailwind CSS
- Framer Motion
- React Router DOM v6
- React Hook Form + Zod

## Desenvolvimento local

```bash
npm install
npm run dev
```

## Deploy no GitHub Pages

### 1. Crie o repositório no GitHub

Crie um repositório público (ex: `vecta-site`).

### 2. Configure o `vite.config.js`

- Se usar **domínio próprio** (ex: `vectaconsultoria.com.br`): mantenha `base: '/'`
- Se usar **`usuario.github.io/vecta-site`**: mude para `base: '/vecta-site/'`

### 3. Habilite GitHub Pages com GitHub Actions

No repositório → **Settings → Pages → Source → GitHub Actions**

### 4. Suba o código

```bash
git init
git add .
git commit -m "chore: initial commit"
git remote add origin https://github.com/SEU_USUARIO/vecta-site.git
git push -u origin main
```

O deploy acontece automaticamente a cada push na branch `main`.

### 5. (Opcional) Domínio próprio

Crie um arquivo `public/CNAME` com o conteúdo:
```
vectaconsultoria.com.br
```

E configure o DNS do domínio apontando para o GitHub Pages.

## Formulário de contato

O formulário atual exibe apenas um toast de confirmação (sem envio de dados).
Para ativar o envio real, integre um serviço como:
- [Formspree](https://formspree.io) — gratuito, sem backend
- [EmailJS](https://emailjs.com) — envia e-mail direto do browser
- [Web3Forms](https://web3forms.com) — simples e gratuito
