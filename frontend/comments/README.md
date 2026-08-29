# Research Vault React Comments

This is a React/Vite "island" mounted inside the existing PHP `research.php` page.
PHP/MySQL remain the backend. Vite is only used locally to compile the React UI.

## Build on your laptop

```bash
cd frontend/comments
npm install
npm run build
```

Vite writes deployable files directly to:

```text
assets/react-comments/research-comments.js
assets/react-comments/research-comments.css
```

## Live-server deployment

Upload/overwrite:

```text
research.php
api/comments.php
assets/react-comments/research-comments.js
assets/react-comments/research-comments.css
```

The live server does NOT need Node.js or Vite.

If the compiled React bundle is unavailable, the old PHP comment section remains as a fallback.
