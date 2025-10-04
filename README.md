# 📝Essência Digital - Blog Pessoal

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## 📝 DESENVOLVIMENTO COMPLETO - ESSÊNCIA DIGITAL 
Um blog pessoal moderno e responsivo desenvolvido com Next.js 14, focado em compartilhar conhecimentos sobre desenvolvimento web, carreira em tecnologia e bem-estar.

## Tecnologias Utilizadas
Frontend & Framework
Next.js 14 com App Router

TypeScript para tipagem estática

React 18 com hooks modernos

Tailwind CSS v4 para estilização

Framer Motion para animações

## Estilização & UI
Tailwind CSS v4 (configuração via CSS)

CSS Variables para theming

Lucide React para ícones

Next-Themes para toggle dark/light

Funcionalidades & Features
SSR/SSG com Server Components

Roteamento dinâmico com [slug]

Otimização de imagens com Next.js Image

SEO otimizado com metadata dinâmica

Design responsivo mobile-first

## 📁 Estrutura do Projeto
text
essencia-digital/
├── app/                          # App Router do Next.js 14
│   ├── layout.tsx               # Layout principal com providers
│   ├── page.tsx                 # Página inicial
│   ├── globals.css              # Estilos globais e variáveis CSS
│   ├── about/
│   │   └── page.tsx             # Página Sobre
│   └── posts/
│       ├── page.tsx             # Lista todos os posts
│       ├── [slug]/
│       │   ├── page.tsx         # Página individual do post
│       │   └── PostActionsClient.tsx
│       ├── carreira/
│       │   └── page.tsx         # Posts de Carreira
│       ├── tecnologia/
│       │   └── page.tsx         # Posts de Tecnologia
│       ├── bem-estar/
│       │   └── page.tsx         # Posts de Bem-estar
│       └── trabalho/
│           └── page.tsx         # Posts de Trabalho
├── components/                   # Componentes reutilizáveis
│   ├── Navbar.tsx               # Navegação com dropdown
│   ├── Footer.tsx               # Rodapé com links
│   ├── PostCard.tsx             # Card de post com imagem
│   ├── LikeButton.tsx           # Interação de curtir
│   ├── CommentsBox.tsx          # Sistema de comentários
│   ├── ThemeToggle.tsx          # Toggle dark/light mode
│   └── ThemeProvider.tsx        # Provider de tema
├── data/
│   └── postsData.ts             # Dados dos posts e funções
├── public/                      # Arquivos estáticos
└── Configurações/
    ├── postcss.config.js        # Config PostCSS (Tailwind v4)
    └── package.json             # Dependências do projeto

Funcionalidades Implementadas
Completamente Funcional
Layout responsivo com design moderno

Sistema de temas dark/light com persistência

Navegação completa entre páginas

Blog funcional com posts em categorias

Cards de posts com imagens e metadados

Páginas individuais de posts com conteúdo rico

Sistema de categorias organizado

Componentes interativos (like, comentários)

SEO otimizado com metadata dinâmica

Animações suaves com Framer Motion

## Características Técnicas
Server Components para melhor performance

Geração estática de páginas com generateStaticParams

Otimização de imagens automática

Tipagem TypeScript completa

Variáveis CSS para theming consistente

Estado local persistente no localStorage

## 🛠️ Como Executar o Projeto
Pré-requisitos
Node.js 18+

npm ou yarn

Instalação
bash
### Clone o repositório
git clone [url-do-repositorio]
cd essencia-digital

### Instale as dependências
npm install

### Execute em desenvolvimento
npm run dev
Build para Produção
bash
### Build otimizado
npm run build

### xecutar em produção
npm start

## Destaques do Desenvolvimento
Arquitetura Moderna
Utilização do App Router do Next.js 14

Server Components como padrão

Client Components apenas para interatividade

Estrutura de pastas organizada por feature

Performance
SSG para páginas de posts

Otimização de imagens nativa

Bundle splitting automático

Font optimization do Next.js

UX/UI
Design system consistente com variáveis CSS

Animações performáticas com Framer Motion

Feedback visual em todas as interações

Acessibilidade com ARIA labels

## Próximas Implementações Sugeridas
## Melhorias Imediatas
Sistema de busca em tempo real

Paginação para lista de posts

Compartilhamento em redes sociais

Leitura progressiva (progress bar)

Modo de contraste para acessibilidade

## 📈 Funcionalidades Avançadas
Sistema de autenticação para comentários

Backend integrado (Next.js API Routes)

Banco de dados para posts e comentários

Sistema de rascunhos e agendamento

Análytics integrado

## Otimizações de UX
Loading states skeleton screens

Scroll infinito na lista de posts

Preview em hover dos posts

Modo de leitura focada

Bookmarks para posts favoritos

## Otimizações Técnicas
PWA (Progressive Web App)

Cache strategy avançada

Lazy loading de componentes

Performance monitoring

Testes automatizados (Jest, Cypress)

## 📊 Status do Projeto
## ✅ CONCLUÍDO - Blog totalmente funcional e pronto para produção
## 🚀 EM DESENVOLVIMENTO - Novas features sendo planejadas
## 📋 PLANEJADO - Funcionalidades futuras

### 👨‍💻 Desenvolvido Por
Valdomira Cardoso
Desenvolvedora Full Stack em Formação

## 📄 Licença
Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.


