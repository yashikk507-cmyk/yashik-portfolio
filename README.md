# Yashik's portfolio
React, Vite and TypeScript. Fully static, so there is no server to wake up.

## Run locally (Node 20+)
    npm install
    npm run dev
    npm run build && npm run preview

## Add your details
Edit `src/config.ts`. For the resume, add `public/resume.pdf` and set `resume: 'resume.pdf'`.

## Deploy to GitHub Pages
1. Create an empty public repository named `yashik-portfolio`.
2. In this folder:

       git init -b main
       git add .
       git commit -m "Portfolio"
       git remote add origin https://github.com/yashikk507-cmyk/yashik-portfolio.git
       git push -u origin main

3. In the repository: Settings, Pages, Source: **GitHub Actions**.
4. Open the Actions tab; if the first run failed before step 3, re-run it.

Site: https://yashikk507-cmyk.github.io/yashik-portfolio/

If you rename the repository, change `base` in `vite.config.ts`.
