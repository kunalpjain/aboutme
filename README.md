# Kunal Jain - Personal Website

[www.kunal-jain.com](https://www.kunal-jain.com) runs on React 18, TypeScript and Vite. Edit the portfolio content in `src/App.tsx`, styles in `src/index.css` and search metadata in `index.html`. The decorative canvas is drawn by `src/Signal.tsx`.

## Local development

Use Node.js 18 or later and npm 9 or later.

```bash
npm ci
npm start
```

Open [localhost:3000](http://localhost:3000).

## Production checks

```bash
npm run lint
npm run build
npm run preview
```

The build type-checks the app and runs Vite. Then `prerender.mjs` renders the page into `build/index.html` so the content is available before React loads. Keep the empty root element in the source HTML as the insertion point.

## 🚀 Deployment

This website is automatically deployed to Cloudflare Pages when changes are pushed to the main branch.

### Cloudflare Pages Configuration

- **Build command**: `npm run build`
- **Build output directory**: `build`
- **Root directory**: `/`
- **Node.js version**: 18

### Custom Domain Setup

1. Domain purchased and managed through Cloudflare
2. DNS records automatically configured
3. SSL/TLS encryption enabled
4. Custom domain: `kunal-jain.com`

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Feel free to fork this project and customize it for your own use!

---

Built with ❤️ by Kunal Jain
