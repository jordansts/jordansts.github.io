# Portfólio

Next.js (exportação estática) + TypeScript. O conteúdo fica em `data/content.ts`.

    npm install
    npm run dev     # http://localhost:3000
    npm run build   # gera ./out

Publicação: o workflow em `.github/workflows/deploy.yml` publica no GitHub Pages
a cada push em `master` (em Settings > Pages, Source = "GitHub Actions").
