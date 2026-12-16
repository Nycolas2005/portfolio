# Nycolas Davi — Portfólio

Projeto React, TypeScript e Vite. Estilos em CSS por componente, fontes locais Inter e Space Grotesk, animações GSAP e rolagem Lenis.

## Desenvolvimento

Use Node.js 22.13+ e npm. Na pasta que contém package.json, execute

```sh
npm ci
npm run dev
```

Abra o endereço exibido pelo Vite. Para testar a versão de produção, execute

```sh
npm run lint
npm run build
node scripts/verify-dist.mjs
npm run preview
```

Para publicar, envie o conteúdo gerado em dist para uma hospedagem estática.

## Edição

- Dados pessoais, links, projetos e experiência ficam em src/content/portfolio.ts.
- A foto original está em public/images/nycolas-portrait.webp. O efeito monocromático é aplicado em Hero.css. Use portrait com valor null para ocultar a foto.
- Os textos de abertura e apresentação ficam em Hero.tsx e About.tsx.
- O mapa usa src/data/technologies.ts e src/components/sections/Technologies.
- As animações respeitam a preferência de movimento reduzido do sistema.

As prévias na pasta previews são capturas da página no Chromium.

A rolagem com roda do mouse, trackpad e gestos de toque é circular. Com movimento reduzido, o site mantém a rolagem nativa e oculta a repetição visual da abertura.
