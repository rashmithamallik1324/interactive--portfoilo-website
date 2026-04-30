# Rashmitha | Professional Portfolio Website

> **TDA Task 1 — Week 1: HTML & CSS Portfolio Submission**

A modern, fully responsive personal portfolio website built with semantic **HTML5** and advanced **CSS3** — no frameworks, no build tools. It showcases professional identity, technical skills, and a curated project gallery, all wrapped in a polished dual-theme UI.

![Desktop View](screenshots/desktop-view.png)

---

##  Project Overview

The goal of this project was to produce a multi-section personal portfolio website that goes beyond the basic requirements and mirrors real-world professional web development standards.

### Key Objectives Met

| Objective | Status |
|---|---|
| Semantic HTML5 document structure | ✔ Complete |
| About / Hero section with profile photo | ✔ Complete |
| Skills section with progress bars | ✔ Complete |
| Projects section with gallery cards | ✔ Complete |
| Contact section with functional form | ✔ Complete |
| Social media links (LinkedIn, GitHub, Instagram, Telegram) | ✔ Complete |
| Light/Dark theme toggle | ✔ Complete |
| Resume download link | ✔ Complete |
| Responsive design (mobile → desktop) | ✔ Complete |
| SEO metadata (title + meta description) | ✔ Complete |

---

## 📁 File Structure

```text
TDA Task1/
│
├── index.html          # HTML structure and JavaScript logic
├── style.css           # External stylesheet for design and layout
├── README.md           # This documentation file
└── images/             # All visual assets
    ├── rashmitha.jpg   # Profile photo displayed in the Hero section
    ├── project1.png    # Thumbnail for "E-Commerce Frontend" project card
    ├── project2.png    # Thumbnail for "Task Manager" project card
    └── project3.png    # Thumbnail for "Portfolio Website" project card
```

> **Note:** `resume.pdf` should be placed in the root `TDA Task1/` directory to enable the Resume download button.

---

## ⚙️ Setup & Running Instructions

This project requires **zero dependencies, zero build steps, and zero server setup**. It is a pure client-side website.

1. **Download / Clone** the project folder to your local machine.
2. Confirm the following files exist:
   - `index.html`
   - `README.md`
   - `images/rashmitha.jpg`
   - `images/project1.png`, `project2.png`, `project3.png`
3. Open `index.html` in any modern browser by **double-clicking** the file, or by dragging it into a browser window.

**Compatible browsers:** Google Chrome, Mozilla Firefox, Microsoft Edge, Safari (any version released after 2020).

---

##  Sections & Features

### 1. Header & Navigation
- **Fixed top bar** with a frosted-glass `backdrop-filter: blur(10px)` effect.
- **Logo** ("Rashmitha.") displayed with the accent gradient.
- **Nav links** — smooth-scroll anchors to `#about`, `#skills`, `#projects`, `#contact`.
- Each link has an animated underline that slides in on hover.
- **Dark/Light Theme Toggle** button with a sun/moon icon (stored in `localStorage`).

---

### 2. Hero / About Section (`#about`)
- Full-viewport-height section that is the first thing a visitor sees.
- **Two-column grid layout:** bio text on the left, profile photo on the right.
- **Profile photo** (`images/rashmitha.jpg`) displayed in a circle with an `object-position: center 25%` crop and a soft pink glow halo behind it.
- Bio text includes:
  - `<h1>` — Name ("Hi, I'm Rashmitha")
  - `<h2>` — Role ("Web Developer")
  - `<p>` — Short professional bio
- **Call-to-Action buttons:**
  - **"View Projects"** — scrolls to `#projects`
  - **"Resume ⬇"** — triggers a direct download of `resume.pdf`

![Hero Section](screenshots/hero-section.png)

---

### 3. Skills Section (`#skills`)
- Alternating background (`--bg-alt`) to visually separate it from adjacent sections.
- **Responsive grid** (`auto-fit, minmax(300px, 1fr)`) of four skill cards.
- Each card contains:
  - A branded **Font Awesome icon** with its official brand color (HTML5 orange, CSS3 blue, JS yellow, Responsive green).
  - The skill name and a **percentage label**.
  - An animated **progress bar** filled according to the percentage.
  - A one-line description.

![Skills Section](screenshots/skills-section.png)

| Skill | Proficiency |
|---|---|
| Semantic HTML5 | 95% |
| Modern CSS3 | 90% |
| JavaScript | 80% |
| Responsive Design | 95% |

---

### 4. Projects Section (`#projects`)
- Responsive project card grid (`auto-fit, minmax(300px, 1fr)`).
- Each project card includes:
  - A **custom image thumbnail** (200px tall, `object-fit: cover`).
  - Project title (`<h3>`).
  - A short description (`<p>`).
  - **Two action links:** "Live Demo" and "Code" (GitHub).
- Cards lift up (`translateY(-10px)`) with a shadow on hover.

![Projects Section](screenshots/project-section-view.png)

| # | Project | Description |
|---|---|---|
| 1 | E-Commerce Frontend | Responsive product catalog & shopping cart UI |
| 2 | Task Manager | Interactive to-do app using `localStorage` for persistence |
| 3 | Portfolio Website | This website — built with HTML5, CSS3, and modern design principles |

---

### 5. Contact Section (`#contact`)
- Alternating background (`--bg-alt`).
- A centered **card container** (max-width 800px) with:
  - **Email info block** with a linked mailto address (`rashmitha1729@gmail.com`).
  - **Contact Form** with client-side HTML5 validation:
    - Full Name (`type="text"`, `required`)
    - Email Address (`type="email"`, `required`)
    - Message (`<textarea>`, `required`)
    - Submit button triggers a confirmation `alert()` (prevents page reload via `event.preventDefault()`).
- **Social Media Icons** displayed below the form:
  - LinkedIn → `linkedin.com/in/rashmitha1729`
  - GitHub → `github.com/rashmithamallik1324`
  - Instagram → `instagram.com/midnight.void.x`
  - Telegram → `t.me/rashmithamallik`

![Contact Section](screenshots/contact-section.png)

---

### 6. Footer
- Vertical, centered layout with:
  - Name displayed in the accent gradient.
  - Quick navigation links (About, Contact).
  - "Designed by Rashmitha © 2026" credit line.

![Footer Section](screenshots/footer-section.png)

---

##  Design System

### Color Themes

The site supports two complete themes, toggled by adding the `.dark-mode` class to `<html>` and persisted via `localStorage`.

#### Light Mode (Default) — *Light Pink & Cream*
| Variable | Value | Role |
|---|---|---|
| `--bg-main` | `#fffaf0` | Page background (Cream) |
| `--bg-card` | `#ffffff` | Card surfaces |
| `--bg-alt` | `#ffe8ee` | Alternating section fill |
| `--text-main` | `#4a3b3c` | Body text |
| `--text-muted` | `#8c7375` | Secondary text |
| `--accent-primary` | `#e05c75` | Buttons, icons, highlights |
| `--accent-secondary` | `#ff9eab` | Gradient end, skill percent |
| `--accent-gradient` | `135deg, #e05c75 → #ffb3c1` | Gradient fills |
| `--header-bg` | `rgba(255,245,242, 0.92)` | Frosted header |

#### Dark Mode — *Dark Rose*
| Variable | Value | Role |
|---|---|---|
| `--bg-main` | `#2a1f21` | Page background |
| `--bg-card` | `#38292c` | Card surfaces |
| `--bg-alt` | `#312426` | Alternating section fill |
| `--text-main` | `#fff0f5` | Body text |
| `--text-muted` | `#c7b6b8` | Secondary text |
| `--accent-primary` | `#ff6b81` | Buttons, icons, highlights |
| `--accent-gradient` | `135deg, #ff6b81 → #ff9eab` | Gradient fills |

### Typography
- **Font:** [Inter](https://fonts.google.com/specimen/Inter) (Google Fonts) — weights 300, 400, 500, 600, 700
- **Font Stack Fallback:** `sans-serif`
- **Heading sizes:** `h1` = 4rem, `h2` = 2rem, section titles = 2.5rem

### Animations & Transitions
- **Global transition:** `all 0.3s cubic-bezier(0.4, 0, 0.2, 1)` — applied to all interactive elements.
- **Hover effects:** Cards and social icons lift with `translateY(-10px)`.
- **Nav underlines:** Animate from 0% to 100% width on hover.
- **Profile photo:** Subtle `scale(1.02)` on hover.
- **Buttons:** Rise by `translateY(-3px)` with a shadow on hover.

---

##  Technical Implementation

### Semantic HTML5
All content is wrapped in appropriate semantic elements for accessibility and SEO:

```
<header>   → Site logo + navigation bar
  <nav>    → Internal anchor links
<main>
  <section id="about">    → Hero / About content
  <section id="skills">   → Skill progress cards
  <section id="projects"> → Project gallery cards
  <section id="contact">  → Contact info + form
<footer>   → Copyright & quick links
```

### CSS Architecture
- **External Stylesheet** (`style.css`) — fully separates structure from presentation.
- **CSS Selectors** — utilizes multiple selector types (element, class, ID, pseudo-class) for targeted styling.
- **CSS Custom Properties** (`--variable`) for all colors and transitions — makes theming trivial.
- **CSS Grid** — used for the hero two-column layout and card grids.
- **Flexbox** — used for navigation, contact info row, social links, and footer.
- **`backdrop-filter: blur()`** — frosted-glass header effect.
- **`@media` queries** — responsive breakpoints at 900px and 600px.

### JavaScript
A small inline `<script>` block (no external JS file) manages the theme:

```javascript
// On page load: reads saved preference from localStorage
// Falls back to system preference via matchMedia('prefers-color-scheme: dark')
// On click: toggles .dark-mode on <html>, saves preference, swaps sun/moon icon
```

### External CDN Dependencies
| Library | Purpose | CDN |
|---|---|---|
| Google Fonts — Inter | Typography | `fonts.googleapis.com` |
| Font Awesome 6.4.0 | All icons (nav, skills, social, contact) | `cdnjs.cloudflare.com` |

---

## 📱 Responsive Design

| Breakpoint | Layout Change |
|---|---|
| > 900px | Full two-column hero (text + image side-by-side) |
| ≤ 900px | Single-column hero (image stacks below text, text centered) |
| ≤ 600px | Navigation links hidden (mobile-friendly hidden nav) |

---

## 🧪 Testing Evidence

### 1. Browser Compatibility
- ✅ Verified in **Google Chrome** (CSS Grid, `backdrop-filter`, CSS variables).
- ✅ Works in **Mozilla Firefox** and **Microsoft Edge**.

### 2. Responsive Layout
- ✅ Tested using Chrome DevTools Device Toolbar across phone (~375px), tablet (~768px), and desktop (1440px) breakpoints.
- ✅ Hero switches to single-column and text re-centers correctly at ≤ 900px.
- ✅ Nav hides at ≤ 600px to prevent overflow on small screens.

### 3. Form Validation
- ✅ Submitting an empty form shows native browser validation prompts on required fields.
- ✅ Entering an invalid email format in the email field triggers browser type validation.
- ✅ A successful submission (all fields filled) triggers a confirmation `alert()` without page reload (`event.preventDefault()`).

### 4. Dark/Light Theme
- ✅ Toggle button switches theme instantly.
- ✅ Preference is saved in `localStorage` and persists across page refreshes.
- ✅ Falls back to system `prefers-color-scheme` on first visit.

### 5. External Links
- ✅ LinkedIn profile link opens in a new tab.
- ✅ GitHub profile link opens in a new tab.
- ✅ Resume button triggers a file download (`download` attribute on `<a>`).

---

## 🔗 Key Links

| Resource | URL |
|---|---|
| LinkedIn | [linkedin.com/in/rashmitha1729](https://www.linkedin.com/in/rashmitha1729) |
| GitHub | [github.com/rashmithamallik1324](https://github.com/rashmithamallik1324) |
| Instagram | [instagram.com/midnight.void.x](https://www.instagram.com/midnight.void.x) |
| Telegram | [t.me/rashmithamallik](https://t.me/rashmithamallik) |
| Contact Email | rashmitha1729@gmail.com |

---

*Designed by Rashmitha © 2026*
