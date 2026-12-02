# NOVA TECH — Laptop Store

A responsive, static laptop-store website designed for GitHub Pages. No PHP, database, or build step is required.

## Run locally
Open `index.html` in a browser. For a local server, use VS Code Live Server.

## Publish on GitHub Pages
1. Create a GitHub repository (for example, `nova-tech-store`).
2. Upload the contents of this folder. Make sure `index.html` is at the repository root.
3. Open **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then Save.
6. Wait for GitHub to publish the site.

## Customize before launch
- **Store name:** Search and replace `NOVA TECH` in `index.html`.
- **WhatsApp number:** Open `assets/script.js` and replace `2348000000000` in `WHATSAPP_NUMBER` with your WhatsApp number, including country code, without `+`.
- **Products:** Edit the `products` array in `assets/script.js`. Prices are sample/demo prices in Nigerian naira. Confirm real stock and prices before publishing.
- **Images:** Product and banner images currently use remote Unsplash image URLs. Replace these with your own product photos for a real store.
- **Email signup:** The newsletter form is a front-end demo and does not save email addresses. Connect it to an email marketing service if you want subscriptions.
- **Quick view:** Currently displays a short specification toast. It can be extended into a full product detail page.

## Notes
The animated laptop intro is built with CSS 3D transforms, so no 3D model download or framework is required. Product images and Google Fonts require an internet connection.
