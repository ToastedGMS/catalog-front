# Catálogo Online

**Este repositório é uma versão pública e sanitizada de um sistema proprietário desenvolvido para um cliente real. Por motivos de segurança, e atentando-me às normas da LGPD, o histórico de commits foi omitido, e os dados sensíveis foram removidos ou substituídos.**

Um sistema online de catálogo de produtos, completo com dashboard administrativo e front-end de e-commerce, ideal para pequenos negócios buscando melhorar a eficiência de sua administração de produtos. Feito do zero com **React** e **TypeScript**. [Link para o back-end](https://github.com/ToastedGMS/catalog-back)

---

## Features

- Display de produtos com design adaptável e layout responsivo
- Testes de integração e arquitetura escalável
- Sistema de carrinho construído com Context API, e integrado com WhatsApp
- Uso de TailwindCSS para um design moderno, leve e adaptável
- Componentes reutilizáveis como carrossel de imagens e produtos
- Arquitetura Component-First
- Clean code com TypeScript
- Integração fácil de ferramentas de SEO
- Design responsivo em mobile e desktop

---

## Tech Stack

- **Frontend: React, TypeScript, Vite**
- **Styling: TailwindCSS**
- **Routing: React Router**
- **Icons: React Icons**
- **Testing: React Testing Library**

---

## Estrutura de Arquivos (Simplificada)

```
src/
├── features
│   ├── auth
│   ├── carrousel
│   ├── cart
│   ├── category
│   ├── dashboard
│   ├── product
│   ├── search
│   └── user
├── index.css
├── main.tsx
├── shared
│   ├── components
│   ├── hooks
│   ├── tests
│   └── utils
├── types
│   ├── Activity.ts
│   ├── CartItem.ts
│   ├── Category.ts
│   ├── Product.ts
│   └── User.ts
├── views
│   ├── CategoryView
│   ├── Error
│   └── Home
└── vite-env.d.ts

```

## Preview

- Live preview: https://catalog-front-production.up.railway.app/
- Live website: https://www.pauladagames.com.br

---

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript)
![Tailwind](https://img.shields.io/badge/TailwindCSS-38B2AC?style=for-the-badge&logo=tailwind-css)
