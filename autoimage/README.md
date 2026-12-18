# Auto Image website (static, deployed on Netlify)

```
autoimage/
  frontend/     The whole site (this is what Netlify publishes)
    index.html, tint-wrap.html, car-audio.html, ...  (pages)
    styles.css, certified.css, service.css            (styles)
    main.js, service.js                               (scripts)
    assets/                                           (logo, fonts, photos)
  backend/      Old Flask version, kept only for reference (not deployed)
  netlify.toml  Tells Netlify to publish the frontend/ folder
```

## Preview locally

Open `frontend/index.html` in the browser, or from the project root:

```
python -m http.server 8000 --directory frontend
```

The contact form only sends once the site is on Netlify.

## Deploy

Push to GitHub, then in Netlify: Add new site > Import an existing project.
Build command: empty. Publish directory: `frontend` (already set in netlify.toml).

## Where to edit things

- Phone, email, hours, services and highlights: the `DEFAULTS` object in `frontend/main.js`
- Contact form messages: Netlify dashboard > Forms > "contacto"
- Page content and design: files in `frontend/`
