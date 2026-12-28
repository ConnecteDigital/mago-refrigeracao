# Mago Refrigeração

Site de conserto de geladeiras, freezers e refrigeração comercial (Astro estático).

- Dados da empresa (nome, telefone, marcas, GTM): `src/data/site.ts`
- Serviços e textos de cada página: `src/data/servicos.ts`
- Fotos: uma pasta por serviço em `fotos/<slug>/` (a primeira foto vira a foto do serviço). Para trocar, apague o `.jpg` correspondente em `src/assets/fotos/`.
- Blog: `src/content/blog/`
- Domínio: trocar em `src/data/site.ts`, `astro.config.mjs` e `public/robots.txt`

Comandos: `npm install`, `npm run dev`, `npm run build`.
