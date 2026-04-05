# Deepak Sharma — Developer Portfolio

A modern, responsive developer portfolio built with **React + Vite**, ready to deploy on **Vercel** in minutes.

---

## 🚀 Tech Stack

- **React 18** — UI framework
- **Vite 5** — build tool
- **CSS Modules** — scoped styling
- **Vercel** — deployment

---

## 📁 Project Structure

```
deepak-portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Cursor.jsx / .module.css
│   │   ├── Navbar.jsx / .module.css
│   │   ├── Hero.jsx / .module.css
│   │   ├── About.jsx / .module.css
│   │   ├── Skills.jsx / .module.css
│   │   ├── Projects.jsx / .module.css
│   │   ├── Experience.jsx / .module.css
│   │   ├── Contact.jsx / .module.css
│   │   ├── Footer.jsx / .module.css
│   │   └── SectionHeader.jsx / .module.css
│   ├── hooks/
│   │   └── useReveal.js
│   ├── data.js          ← ✏️ Edit your content here
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── vercel.json
└── package.json
```

---

## ✏️ How to Update Content

All portfolio content lives in **`src/data.js`**. Just edit that one file to update:

- Personal info, bio, email, LinkedIn, GitHub
- Education entries
- Skills groups
- Projects (add/remove freely)
- Work experience

---

## 💻 Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open http://localhost:5173
```

---

## ☁️ Deploy to Vercel

### Option A — GitHub + Vercel (Recommended)

1. Push this repo to GitHub:
```bash
git init
git add .
git commit -m "initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/deepak-portfolio.git
git push -u origin main
```

2. Go to [vercel.com](https://vercel.com) → **Add New Project**
3. Import your GitHub repo
4. Vercel auto-detects Vite — click **Deploy**
5. 🎉 Live in ~60 seconds!

### Option B — Vercel CLI

```bash
npm install -g vercel
vercel login
vercel --prod
```

---

## 🔧 Build for Production

```bash
npm run build      # outputs to /dist
npm run preview    # preview production build locally
```

---

## 🎨 Customization Tips

| What to change | Where |
|---|---|
| Your name, bio, email | `src/data.js` → `personal` |
| Add a new project | `src/data.js` → `projects` array |
| Change accent color | `src/index.css` → `--accent` variable |
| Add a new section | Create `Section.jsx` + `Section.module.css`, import in `App.jsx` |
| Update font | `index.html` Google Fonts link + `src/index.css` `--font-*` variables |

---

## 📱 Responsive Breakpoints

| Breakpoint | Layout |
|---|---|
| > 1100px | Full layout with side stats |
| 860px–1100px | Two-column, no decorative rings |
| 560px–860px | Two-column skills, single-col projects |
| < 560px | Fully single column, mobile nav drawer |

---

Made with ♥ by Deepak Sharma
