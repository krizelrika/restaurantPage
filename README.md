# Simple Restaurant Page
A modular restaurant website built with HTML, CSS, and JavaScript bundled using Webpack. The site uses dynamic tab switching to display Home, Menu, and Contact pages without reloading.

## 🚀 Features
- Webpack setup with modular JavaScript
- Dynamic tab navigation using only JavaScript and the DOM
- Pages structured as separate modules:
    - 🏠 Home → Headline, image, description
    - 📜 Menu → List of dishes
    - 📞 Contact → Restaurant address, phone, hours
- Single content container (#content) dynamically updated
- Minimal global code → logic encapsulated in modules

## 🎯 How to Use
- Click Home, Menu, or Contact buttons in the navbar.
- The current tab content replaces whatever is in #content.
- Content is built dynamically by each module and appended via JavaScript.

## 🌱 Future Improvements
- Add custom styling for a polished design.
- Use Webpack loaders to manage images instead of Unsplash placeholders.
- Animate tab transitions for smoother UX.
- Add more restaurant sections (Gallery, Reservations).