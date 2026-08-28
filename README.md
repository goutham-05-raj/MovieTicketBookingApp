# 🎬 CineVerse — Premium Movie Ticket Booking UI

A premium, fully responsive movie ticket booking web application built for **CineWave Entertainment**. Designed with a stealth black aesthetic, 3D animations, glassmorphism, and a complete end-to-end booking flow — all in vanilla HTML, CSS, and JavaScript. Zero dependencies, no build step required.

---

## 🔗 Live Preview

Open `index.html` directly in your browser, or serve locally:

```bash
cd MovieTicketBookingApp
python -m http.server 3000
```

Then visit → **http://localhost:3000**

---

## 📸 Pages

| Page | Description |
|---|---|
| `index.html` | Landing page — hero, movie cards, featured film, amenities, offer banner, footer |
| `booking.html` | Booking page — seat map, real-time summary, checkout form, confirmation modal |

---

## ✨ Features

### Landing Page
- **3D Hero Section** — animated canvas star field, perspective grid lines, floating orbs and ticket stubs, shimmer sweep animation
- **Floating Booking Widget** — City, Movie, Date, Showtime fields with fully visible dark-mode date picker
- **Now Showing Carousel** — 7 movie cards with real poster images, 3D tilt effect (±15°), horizontal drag scroll
- **Featured Movie Spotlight** — large poster, synopsis, rating, and direct booking CTA
- **Premium Experience Section** — IMAX, Dolby Atmos, Recliner Seats, Food & Drinks cards with hover lift
- **Special Offer Banner** — animated promotional section
- **Four-column Footer** — Quick Links, Social Media, App Store / Google Play badges

### Booking Page
- **Interactive Seat Map** — 14 rows × 14 seats, three states: Premium (₹450), Standard (₹250), Occupied
- **Real-time Booking Summary** — seat list and total cost update instantly on every click
- **Checkout Form** — Name, Email, Phone, Payment Method with inline validation (no page reload)
- **Confirmation Modal** — booking reference, seat list, total cost, animated entrance

### Technical Highlights
- ✅ Fully responsive — desktop, tablet, mobile (44px touch targets)
- ✅ Vanilla JS only — no React, Vue, or jQuery
- ✅ Canvas-based particle system + 3D perspective grid
- ✅ Glassmorphism UI — `backdrop-filter` blur panels throughout
- ✅ Accessible — ARIA labels, keyboard navigation, focus styles, screen-reader support
- ✅ Zero build step — open `index.html` directly

---

## 🗂️ Project Structure

```
MovieTicketBookingApp/
├── index.html          # Landing page
├── booking.html        # Seat selection & checkout
├── css/
│   ├── style.css       # Design system, tokens, all landing page styles
│   └── booking.css     # Booking page styles (seat map, form, modal)
└── js/
    ├── main.js         # Particle system, parallax, 3D tilt, star field, movie cards
    └── booking.js      # Seat grid, toggle logic, summary update, form validation, modal
```

---

## 🎨 Design System

| Token | Value | Usage |
|---|---|---|
| Background | `#080808` | Page base |
| Surface | `#111111` | Cards, sections |
| Accent | `#4a9eff` | Borders, glows, focus rings |
| Text | `#f0f0f0` | Primary text |
| Text Muted | `#707080` | Labels, meta info |
| Premium Seat | `rgba(30,50,90,0.20)` | Rows A–D |
| Standard Seat | `rgba(20,30,55,0.18)` | Rows E–N |
| Selected Seat | `#1c2a42` | User selection |

**Fonts:** Cinzel (display/headings) + Inter (body) via Google Fonts

---

## 🎟️ Booking Flow

```
Landing Page
    │
    ▼
Browse Movies (Now Showing / Featured)
    │
    ▼
Click "Book Now" / "Book Tickets"
    │
    ▼
Booking Page — Select Seats
    │
    ▼
Fill Checkout Form (Name, Email, Phone, Payment)
    │
    ▼
Click "Confirm Booking"
    │
    ▼
Confirmation Modal (Booking Ref + Summary)
```

---

## 💺 Seat Pricing

| Type | Rows | Price |
|---|---|---|
| Premium | A – D | ₹ 450 / seat |
| Standard | E – N | ₹ 250 / seat |

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Structure and semantics |
| CSS3 | Stealth black design system, animations, glassmorphism, responsive layout |
| Vanilla JavaScript (ES6+) | Interactivity — canvas, seat logic, form validation |
| HTML5 Canvas API | Star field, 3D perspective grid lines |
| Google Fonts | Cinzel + Inter |
| Boxicons | Icon library |
| Unsplash | Movie poster images (external CDN) |

---

## 🚀 Getting Started

**No installation needed.**

```bash
# Clone the repo
git clone https://github.com/goutham-05-raj/MovieTicketBookingApp.git

# Navigate into it
cd MovieTicketBookingApp

# Option 1 — Open directly
open index.html

# Option 2 — Serve with Python
python -m http.server 3000
# → http://localhost:3000
```

---

## 📋 Browser Support

| Browser | Support |
|---|---|
| Chrome 90+ | ✅ Full |
| Firefox 88+ | ✅ Full |
| Safari 14+ | ✅ Full |
| Edge 90+ | ✅ Full |
| Mobile Chrome / Safari | ✅ Full |

---

## 👤 Author

**Goutham Raj**
GitHub → [@goutham-05-raj](https://github.com/goutham-05-raj)

---

## 📄 License

This project was built as part of the **CineWave Entertainment** academic/demo assignment.

---

*Built with ❤️ using pure HTML, CSS & JavaScript — no frameworks, no build tools, just code.*
