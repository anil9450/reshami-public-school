# Reshami Public School — Website

A complete Next.js website for **Reshami Public School**, Ataria, Dharammarpur, Ghazipur – 233232.

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Run development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

### 3. Build for production
```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
reshami-school/
├── pages/
│   ├── _app.js          # App wrapper
│   ├── _document.js     # Custom HTML document
│   └── index.js         # Main homepage (all sections)
├── components/
│   └── Navbar.js        # Navigation bar
├── styles/
│   └── globals.css      # All styles
├── public/              # Static assets (add images here)
└── package.json
```

---

## 🖼️ Adding Real Photos

Add these images to the `/public/` folder:

| File | Used In |
|------|---------|
| `logo.png` | Navbar logo (replace emoji "R") |
| `school.jpg` | Hero section background |
| `about.jpg` | About section |
| `gallery/1.jpg` … `gallery/6.jpg` | Gallery grid |

Then update `index.js` and `Navbar.js` to use `<img src="/school.jpg" />` instead of placeholders.

---

## 📋 Website Sections

1. **Navbar** — Fixed navigation with mobile menu
2. **Hero** — Full-screen with stats (15+ years, 1200+ students, 60+ faculty)
3. **News Ticker** — Scrolling notices
4. **About** — School overview + values
5. **Programs** — Nursery to Class XII + Co-curricular
6. **Facilities** — 8 facility cards
7. **Notice Board** — 5 latest notices + school timings
8. **Gallery** — 6-item photo grid
9. **Admissions** — 4-step process
10. **Contact** — Enquiry form + map
11. **Footer** — Links + school info

---

## 🎨 Color Theme

- **Navy**: `#0d1b3e`
- **Gold**: `#c9922a`
- **Cream**: `#fdf8f0`
- **Saffron**: `#e8650a`

---

## 📞 Contact Details (Pre-filled)
- **Phone**: +91 94158 94772
- **Address**: Ataria, Dharammarpur, Ghazipur – 233232
- **State**: Uttar Pradesh, India

---

## 🌐 Deployment

Deploy easily to **Vercel** (recommended for Next.js):
1. Push to GitHub
2. Connect to [vercel.com](https://vercel.com)
3. Deploy in 1 click — free hosting!
