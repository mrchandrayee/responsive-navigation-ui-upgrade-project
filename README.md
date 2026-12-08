# Responsive Navigation UI Upgrade

Runnable vanilla HTML/CSS/JavaScript recreation of the uploaded 13.43-second video titled **RESPONSIVE NAVIGATION UI UPGRADE — HTML | CSS | JS**.

## What the video shows

A light lavender page with two navigation examples for the fictional **AV Studio** brand:

### Basic Navigation UI
- White rounded navigation bar with AV Studio logo
- Desktop links: Home, About Us, Services, Blog, Contact Us
- Active Home link with a purple underline
- Mobile menu button
- Mobile navigation panel with logo, close button and vertical links

### Premium Navigation UI
- White rounded bar with AV Studio logo and horizontal navigation links
- Social icons for Facebook, Instagram and YouTube
- Purple gradient Get Started CTA with arrow
- Mobile menu button
- Premium slide-in mobile drawer with navigation links, social icons and gradient CTA
- Dark translucent page overlay behind the drawer

## Readable code snippets from the screen

The HTML source panel visibly includes:
```html
<header class="navbar" id="navbar">
  <a href="#" class="logo">AV Studio</a>
  <nav class="nav-menu" id="navMenu">
    <a href="#" class="nav-link active">Home</a>
    <a href="#about" class="nav-link">About Us</a>
    <a href="#services" class="nav-link">Services</a>
    <a href="#blog" class="nav-link">Blog</a>
    <a href="#contact" class="nav-link">Contact Us</a>
    <div class="mobile-actions">
      <div class="social-icons"></div>
      <a href="#" class="nav-cta">Get Started</a>
    </div>
  </nav>
  <button class="menu-toggle" id="menuToggle">
    <span class="hamburger-line"></span>
  </button>
</header>
```

The CSS preview visibly includes:
```css
@media (max-width: 850px) {
  .menu-toggle {
    display: flex;
  }
  .nav-menu {
    transform: translateX(100%);
    visibility: hidden;
  }
  .nav-menu.open {
    transform: translateX(0);
    visibility: visible;
  }
}

.menu-toggle {
  width: 44px;
  height: 44px;
  background: #f4effd;
  border-radius: 10px;
}

.hamburger-line {
  width: 22px;
  height: 2px;
  border-radius: 5px;
  background: linear-gradient(90deg, #8b35ee, #c44bff);
}
```

The JavaScript preview visibly shows click handling that toggles the menu's `open` class, toggles an overlay's `show` class, updates `aria-expanded`, updates the menu button's `aria-label`, and sets `document.body.style.overflow` to prevent background scrolling while the menu is open.

The code preview is small; these are the legible fragments. The complete project is a functional reconstruction, not a byte-for-byte copy of the original source.

## Implemented interactions
- Desktop navigation with active link state.
- Basic mobile menu opens below its navbar and closes with its X button.
- Premium mobile menu slides in from the right.
- Premium overlay closes the drawer when clicked.
- Escape key closes open mobile navigation.
- ARIA labels and expanded/hidden states update.
- Background scrolling is locked while the premium drawer is open.
- Responsive desktop/mobile layouts.

## Project structure
```text
responsive-navigation-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Run locally
Open `index.html`, or run:
```bash
python3 -m http.server 8000
```
Then visit http://localhost:8000.

## Scope
This is a front-end navigation demo. Links are sample anchor destinations; no router, CMS, authentication, or backend is connected.
