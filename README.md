# Dinesh Portfolio

Personal developer portfolio built with **HTML5**, **CSS3**, and **vanilla JavaScript**.

## Features

- Fixed navigation bar with responsive mobile hamburger menu (`< 960px`) and smooth anchor scrolling
- Hero section with **Hire Me**, **View Projects**, and **Print / Save Resume** (`@media print` layout)
- About, Education, Skills, Services, Projects, Experience, Achievements, and Statistics sections
- Client-side validated Contact form with inline status feedback
- Floating scroll-to-top button that appears on scroll

## Project Structure

```text
portfolio/
├── index.html          # Portfolio sections and semantic markup
├── style.css           # Responsive styles, grid alignment, and print styles
├── script.js           # Mobile nav, scroll-to-top, print resume, and form validation
├── vercel.json         # Vercel static hosting config
├── assets/
│   └── profile.jpg     # Hero portrait image
└── README.md           # Project documentation
```

## Before Publishing

Update the placeholder contact details in `index.html`:
- Email (`dinesh@example.com`)
- Phone number (`+91 9876543210`)
- LinkedIn URL (`https://www.linkedin.com`)

## Running Locally & Deploying to Vercel

- **Run locally:** Open `index.html` in a browser or run `npx.cmd serve .` inside `portfolio/`.
- **Deploy to Vercel:** Push to GitHub and import into Vercel with **Framework Preset:** `Other`, **Root Directory:** `./`, and empty Build/Output settings.
