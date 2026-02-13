# Blue Business Template

A clean, modern, responsive small business website template built with HTML5, CSS3, Bootstrap 5, and vanilla JavaScript.

## Features

- Fully responsive design (desktop, tablet, mobile)
- Single responsive codebase
- Clean blue, gray, black, and white color palette
- Smooth scrolling navigation
- Hero section with CTA
- About Us, Services, and Contact Us sections
- Form validation and interactive elements

## File Structure

```
blue-business/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # Custom styles
├── js/
│   └── main.js         # JavaScript functionality
├── images/
│   └── (place your images here)
└── README.md           # This file
```

## Getting Started

1. **Extract the folder** to your desired location
2. **Open index.html** in any modern web browser (Chrome, Firefox, Edge, Safari)
3. The template will render immediately with placeholder content

## Customization Guide

### Replacing Images

**Logo:**
- File: `index.html`
- Find: `<img src="https://placehold.co/150x50/2563eb/ffffff?text=LOGO" ... id="logoImage">`
- Replace with: `<img src="images/your-logo.png" alt="Your Logo" id="logoImage">`
- Also update in: Footer section

**Hero Background:**
- File: `css/style.css`
- Find: `.hero-section` rule
- Replace: `background-image` URL with your local image path

**About Us Image:**
- File: `index.html`
- Find: `<img ... id="aboutImage">`
- Replace with: `<img src="images/about.jpg" alt="About Us" id="aboutImage">`

### Replacing Text Content

All text in `index.html` can be modified directly:
- Company name: Search and replace "Your Business Name"
- Section content: Edit text between tags
- Contact info: Update address, phone, email

### Color Customization

Edit CSS variables in `css/style.css`:
```css
:root {
    --color-primary: #2563eb;      /* Main blue */
    --color-primary-dark: #1d4ed8; /* Darker blue */
    --color-black: #1f2937;       /* Text black */
}
```

### Contact Form

The form currently shows an alert on submission. To connect to a backend:
1. File: `js/main.js`
2. Modify the form submission handler
3. Add your API endpoint or form service (Formspree, Netlify Forms, etc.)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Credits

- Bootstrap 5: https://getbootstrap.com/
- Bootstrap Icons: https://icons.getbootstrap.com/
- Placeholder images: https://placehold.co/
- Hero background: Unsplash (royalty-free)

## License

Free to use for personal and commercial projects.
