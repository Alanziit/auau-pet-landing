# AuAu Pet — Landing Page (React + TypeScript)

Landing page responsiva de um pet shop de bairro fictício, feita como peça de
portfólio. Demonstra estrutura de projeto React com Vite, componentes
tipados, formulário com validação e CSS mobile-first sem biblioteca de UI.

## Stack

- React 18 + TypeScript (strict)
- Vite 5
- CSS puro, mobile-first, sem biblioteca de componentes

## Como rodar

```bash
npm install
npm run dev
```

Abra http://localhost:5173 no navegador.

Outros comandos:

```bash
npm run build    # compila (tsc) e gera a pasta dist/
npm run preview  # serve o build de produção localmente
```

## Funcionalidades

- Navbar fixa com menu mobile (hamburger) e destaque ao rolar
- Hero com CTA, estatísticas e cards
- Seção de serviços (4 cards, dados em `src/data.ts`)
- Planos mensais com plano em destaque
- Depoimentos de clientes
- Formulário de agendamento com validação (nome, telefone com DDD, nome do
  pet, serviço) e tela de confirmação — sem envio real; trocar o `handleSubmit`
  por um `fetch` para a API em produção
- Rodapé com horários e contato
- Layout responsivo (1 coluna no mobile, até 4 no desktop) e
  `prefers-reduced-motion` respeitado

## Estrutura

```
src/
  main.tsx            # entrada da aplicação
  App.tsx             # composição das seções
  data.ts             # serviços, planos e depoimentos (dados tipados)
  index.css           # estilos globais, mobile-first
  components/
    Navbar.tsx        # menu fixo + mobile
    Hero.tsx
    Services.tsx
    Pricing.tsx
    Testimonials.tsx
    ContactForm.tsx   # formulário com validação
    Footer.tsx
```

## Deploy (exemplo com Vercel)

```bash
npm run build
npx vercel --prod
```

Também funciona em Netlify (`npm run build`, pasta `dist/`) ou AWS Amplify /
S3 + CloudFront.

## Observação

Projeto demonstrativo: nomes, preços, depoimentos e contatos são fictícios.
