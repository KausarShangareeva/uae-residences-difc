<div align="center">

<br />

# 🏙️ The Residences DIFC

### _Zabeel District — luxury living in the heart of Dubai_

<br />

![React](https://img.shields.io/badge/React-19-9A742E?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-9A742E?style=flat-square&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-18+-3A3830?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-4-3A3830?style=flat-square&logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-6D7B88?style=flat-square&logo=postgresql&logoColor=white)
![Netlify](https://img.shields.io/badge/Netlify-Deploy-E0C27C?style=flat-square&logo=netlify&logoColor=white)

<br />

> A premium real-estate landing page for a luxury residential tower
> in Dubai International Financial Centre — built with React 19, Vite,
> and a full-stack lead pipeline powered by PostgreSQL and Telegram.

<br />

🌐 **Live demo →** [difc-zabeel.netlify.app](https://difc-zabeel.netlify.app/)

<br />

![The Residences DIFC — Zabeel District](public/residense.png)

<br />

</div>

---

## ✨ Features

- 🌍 **Multilingual** — English, Arabic (RTL), and Russian with live switching
- 🌙 **Dark / Light mode** — theme toggle persisted in `localStorage`
- 💰 **Currency conversion** — AED, USD, EUR with live price recalculation
- 📐 **Area unit toggle** — switch instantly between sq. ft and sq. m
- 📸 **Cloudinary gallery** — lazy-loaded responsive imagery via CDN
- 🏠 **Interactive floor plans** — 5 apartment types with pricing & layouts
- 📝 **Lead capture form** — international phone validation + server-side checks
- 📰 **Blog system** — article index, dynamic routes, related content
- 🔍 **SEO ready** — GA4, Open Graph, Twitter Cards, JSON-LD, sitemap, robots.txt
- 💬 **WhatsApp integration** — floating contact button for instant chat
- 🗄️ **Postgres backend** — persistent lead storage with Telegram notifications
- 📱 **Mobile-first** — fully responsive with scroll-reveal animations

---

## 🛠️ Tools & Tech Stack

### Frontend

| Tool                    | Purpose                              |
| ----------------------- | ------------------------------------ |
| **React 19**            | UI library                           |
| **Vite 7**              | Build tool & dev server              |
| **React Router 7**      | Client-side routing                  |
| **Styled-Components 6** | Global theming & dark mode           |
| **CSS Modules**         | Component-level styles               |
| **Lucide React**        | Icon library                         |
| **React Helmet Async**  | SEO meta tags                        |
| **libphonenumber-js**   | International phone validation       |
| **react-country-flag**  | Country flag icons for phone input   |
| **qrcode.react**        | QR code generation for `/links` page |

### Backend

| Tool                  | Purpose                            |
| --------------------- | ---------------------------------- |
| **Express.js**        | REST API server                    |
| **PostgreSQL**        | Lead data persistence              |
| **express-rate-limit** | Limits form spam                 |
| **Telegram Bot API**  | Instant lead notifications         |

### Infrastructure & DevOps

| Tool                   | Purpose                                |
| ---------------------- | -------------------------------------- |
| **Netlify**            | Frontend hosting & redirects           |
| **Render.com**         | Backend hosting                        |
| **Cloudinary**         | Image CDN with responsive `srcSet`     |
| **Google Analytics 4** | Visitor & event tracking               |
| **ESLint 9**           | Code quality & React hooks linting     |
| **Git / GitHub**       | Version control                        |

---

## 📦 Project Structure

```
📂 src/
  📂 components/             # Shared components (Navigation, Footer, Button, LeadForm…)
  📂 pages/
    📂 Home/                 # Landing page & all section components
      📂 components/         # Hero, Gallery, FloorPlans, Amenities, FAQ…
    📂 Blog/                 # Blog index + cards
    📂 Article/              # Dynamic article page with layout & related posts
  📂 context/
    SettingsContext.jsx      # Currency & area unit state
  📂 i18n/
    LanguageContext.jsx      # i18n provider
    📂 locales/              # en.json · ar.json · ru.json
  📂 data/
    floorPlansBase.js        # 5 apartment types
    countries.js             # Country list for phone input
  📂 content/
    articles.js              # Blog article content
  📂 utils/
    api.js                   # Lead submission client
    phone.js                 # Phone validation & formatting
    formatters.js            # Price & area formatters
    schemas.js               # JSON-LD structured data
    faqData.js               # FAQ content
  📂 styles/
    GlobalStyles.js          # Theme variables & global CSS

📂 backend/
  📂 src/
    app.js                   # Express app
    server.js                # Database and start
    db.js                    # PostgreSQL connection & table init
    📂 routes/
      lead.js                # POST /api/leads
    📂 utils/
      telegram.js            # Telegram bot notifications
      validateLead.js        # Server-side validation

📂 public/
  residense.png · og-image.jpg · favicon.svg · sitemap.xml · robots.txt
  📂 brochures/              # Downloadable PDF materials
  📂 fonts/                  # Custom typography
```

---

## 🚀 Getting Started

**1. Clone the repo**

```bash
git clone https://github.com/KausarShangareeva/05-Residences-DIFC-Zabeel-District.git
cd 05-Residences-DIFC-Zabeel-District
```

**2. Install frontend dependencies**

```bash
npm install
```

**3. Run the dev server**

```bash
npm run dev
```

Open **http://localhost:5173**

**4. (Optional) Run the backend**

```bash
cd backend
npm install
npm run dev
```

Create `backend/.env`:

```env
DATABASE_URL=postgresql://user:password@host:5432/leads
TELEGRAM_BOT_TOKEN=your_bot_token
TELEGRAM_CHAT_ID=your_chat_id
PORT=3001
FRONTEND_URL=http://localhost:5173
DATABASE_SSL=true
```

---

## 🏢 Apartment Types

| Type             | Area        | Units | Starting Price |
| ---------------- | ----------- | ----- | -------------- |
| 1 BR             | 846 sq.ft   | 247   | AED 2.6M       |
| 2 BR             | 1,460 sq.ft | 164   | —              |
| 3 BR             | 1,898 sq.ft | 40    | —              |
| 4 BR             | 3,437 sq.ft | 6     | —              |
| Duplex Penthouse | 4,489 sq.ft | 6     | —              |

**Total: 463 luxury apartments** · Handover: Q4 2029

---

## 🎨 Design System

| Theme   | Icon | Description                          |
| ------- | ---- | ------------------------------------ |
| Light   | ☀️   | Warm beige with antique gold accents |
| Dark    | 🌙   | Deep tones with champagne highlights |

**Color Palette**

| Token        | Hex       | Usage                     |
| ------------ | --------- | ------------------------- |
| Antique Gold | `#9A742E` | Primary buttons & accents |
| Slate Steel  | `#6D7B88` | Secondary elements        |
| Champagne    | `#E0C27C` | Highlights & hover states |
| Warm Beige   | `#F6F1EA` | Light mode background     |
| Charcoal     | `#3A3830` | Headings & dark surfaces  |

**Typography:** Montserrat · Cormorant Garamond · Eugusto · Tangerine · Zain (Arabic)

---

## 🧠 How It Works

1. **Explore the property** — browse the hero, gallery, amenities, and floor plans
2. **Switch language** — English, Arabic (RTL), or Russian
3. **Change currency** — AED, USD, or EUR with instant recalculation
4. **Toggle area units** — sq. ft ↔ sq. m
5. **View floor plans** — 5 apartment types with detailed specs
6. **Book a consultation** — submit the form with validated phone input
7. **Download brochure** — request PDF materials via modal popup
8. **Contact via WhatsApp** — tap the floating action button
9. **Leads are saved** — to PostgreSQL and pushed to Telegram in real time

---

## 📄 Pages

| Route             | Description              |
| ----------------- | ------------------------ |
| `/`               | Main landing page        |
| `/blog`           | Blog index               |
| `/blog/:slug`     | Article page             |
| `/terms`          | Terms and Conditions     |
| `/privacy`        | Privacy Policy           |
| `/block`          | Building block details   |
| `/links`          | QR code links page       |

---

## 🌟 Highlights

- ⚡ **Lighthouse-friendly** — code-split routes, lazy images, prefetched fonts
- ♿ **Accessible** — semantic HTML, focus states, keyboard navigation, RTL support
- 🔐 **Validated everywhere** — client (libphonenumber-js) + server (express-validator)
- 🌐 **SEO-first** — JSON-LD `RealEstateListing`, Open Graph, sitemap, robots.txt
- 📈 **Analytics-ready** — GA4 events on form submissions, gallery views, CTA clicks

---

<div align="center">

<br />

Built with care for premium real estate in Dubai 🌆

</div>
