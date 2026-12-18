# Auto Image website

```
autoimage/
  backend/    Flask server + data
    app.py            serves the frontend and the /api/* routes
    data/             business.json (phone, email, hours...) and services.json
    requirements.txt
  frontend/   Everything the browser loads
    index.html, tint-wrap.html, car-audio.html, ...  (pages)
    styles.css, certified.css, service.css            (styles)
    main.js, service.js                               (scripts)
    assets/                                           (logo, fonts, photos)
```

## Run it

```
cd backend
python -m venv .venv
.venv\Scripts\activate        # Windows  (macOS/Linux: source .venv/bin/activate)
pip install -r requirements.txt
python app.py
```

Open http://127.0.0.1:5000

## Where to edit things

- Phone, email and opening hours: `backend/data/business.json`
- Service names and short descriptions on the home page: `backend/data/services.json`
- Contact form messages are saved to `backend/data/messages.jsonl`
- Page content and design: files in `frontend/`

You can also open `frontend/index.html` directly without the server. The page then uses built-in fallback content, and the contact form will not send.
