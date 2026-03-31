# 🚀 Gugan M K — Portfolio

A modern, animated personal portfolio built with **React 18** — properly structured with Create React App, component-based architecture, and environment-variable-driven EmailJS config.

🌐 **Live Site:** [mkgugan22.github.io/PORTFOLIO](https://mkgugan22.github.io/PORTFOLIO)

---

## 📁 Project Structure

```
portfolio/
├── public/
│   └── index.html              ← HTML shell
├── src/
│   ├── components/
│   │   ├── Nav.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Certificates.jsx
│   │   ├── Contact.jsx         ← EmailJS form (fixed)
│   │   ├── Footer.jsx
│   │   └── SvgIcon.jsx
│   ├── data/
│   │   └── index.js            ← All static content (skills, projects, certs…)
│   ├── hooks/
│   │   └── useReveal.js        ← Scroll-reveal IntersectionObserver hook
│   ├── styles/
│   │   └── global.css          ← All CSS
│   ├── App.jsx                 ← Root component
│   └── index.js                ← React entry point
├── .env.example                ← Copy → .env.local and fill in EmailJS keys
├── .gitignore
├── package.json
└── README.md
```

---

## ⚡ Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Set up EmailJS (see section below)
cp .env.example .env.local
# then edit .env.local with your real keys

# 3. Start dev server
npm start
```

---

## 📧 EmailJS Setup (Contact Form Fix)

The contact form uses **EmailJS** to send real emails — no backend needed.  
Free plan: 200 emails/month.

### Step 1 — Create EmailJS account
[emailjs.com](https://www.emailjs.com) → Sign up free

### Step 2 — Add Gmail Service
Dashboard → **Email Services** → **Add New Service** → Gmail  
→ Connect `mkgugan22@gmail.com` → copy **Service ID**

### Step 3 — Create Email Template
Dashboard → **Email Templates** → **Create New Template**

| Field    | Value |
|----------|-------|
| To email | `mkgugan22@gmail.com` |
| Subject  | `New message from {{from_name}} — Portfolio` |
| Reply To | `{{reply_to}}` |

**Body:**
```
Hi {{to_name}},

New message from your portfolio:

Name:  {{from_name}}
Email: {{from_email}}

{{message}}
```

Save → copy **Template ID**

### Step 4 — Get Public Key
Dashboard → **Account** → **General** → copy **Public Key**

### Step 5 — Add keys to .env.local
```env
REACT_APP_EMAILJS_SERVICE_ID=service_xxxxxxx
REACT_APP_EMAILJS_TEMPLATE_ID=template_xxxxxxx
REACT_APP_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxxxxxxx
```

Restart dev server (`npm start`) after saving. ✅

> ⚠️ **Why the original broke:** The single-file version used placeholder strings
> (`'YOUR_SERVICE_ID'`) directly in the code and never called `emailjs.init()`.
> This project uses env vars (safe, git-ignored) and passes the public key correctly
> as the 4th argument to `emailjs.send()` — the pattern required by `@emailjs/browser` v4.

---

## 🚀 Deploy to Netlify (Recommended)

**Drag & Drop (30 sec):**
1. Run `npm run build`
2. [app.netlify.com](https://app.netlify.com) → Add new site → Deploy manually
3. Drag the `build/` folder → instant live URL
4. In Netlify dashboard → **Site settings → Environment variables** → add your 3 `REACT_APP_EMAILJS_*` keys

**Auto-deploy from GitHub:**
1. Push repo to GitHub
2. Netlify → Import from Git → select repo
3. Build command: `npm run build` · Publish directory: `build`
4. Add environment variables in Netlify dashboard
5. Every `git push` auto-redeploys ✅

---

## 🚀 Deploy to GitHub Pages

```bash
npm install --save-dev gh-pages
```

Add to `package.json`:
```json
"homepage": "https://mkgugan22.github.io/PORTFOLIO",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
```

Then:
```bash
npm run deploy
```

> ⚠️ GitHub Pages does not support environment variables at build time.
> For EmailJS to work on GitHub Pages, you'll need to hard-code the keys
> or use Netlify instead (recommended).

---

## 🛠 Tech Stack

| Layer      | Tech                                    |
|------------|-----------------------------------------|
| UI         | React 18 (CRA)                          |
| Email      | @emailjs/browser v4 (free tier)         |
| Fonts      | Cormorant Garamond + Syne + DM Sans     |
| Animations | CSS + IntersectionObserver              |
| Hosting    | Netlify (recommended) / GitHub Pages    |

---

> Built with ❤️ by Gugan M K · Chennai, India
