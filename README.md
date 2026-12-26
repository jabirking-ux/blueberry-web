# Blueberry Network Website (GitHub Pages)

Static MineBerry-inspired website for the Blueberry Minecraft network — **no store/pricing tables**, open community focus, and **GitHub OAuth** sign-in modal.

## Deploy to GitHub Pages
1. Create a GitHub repository (e.g. `blueberry-web`).
2. Copy the files from `D:\Fakeberry\website\` into the repo and push to `main`.
3. In **Settings → Pages**, set **Source** to `Deploy from a branch` (`main` / `/ (root)`).

## Optional: Enable Live GitHub OAuth
GitHub OAuth requires a small token-exchange endpoint (such as a Cloudflare Worker) because static pages cannot hold a client secret.
1. Create a GitHub OAuth App in **Settings → Developer settings → OAuth Apps**.
2. Set `GITHUB_CLIENT_ID` in `app.js`.
3. Exchange the returned `?code=` on your own server/worker endpoint and fetch `https://api.github.com/user`.
