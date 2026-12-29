# SUBHAN.DEV — Personal Developer Portfolio

A personal portfolio website showcasing my journey as a web developer, my technical skills, selected projects, and ways to connect with me.

**Repository:** [New-portfolio](https://github.com/hussainbaig217-creator/New-portfolio)

---

## About the Project

SUBHAN.DEV is a responsive, single-page personal portfolio built to present my development journey and demonstrate my front-end development skills.

The project focuses on clean layouts, modern UI design, smooth animations, responsive components, and an organized code structure.

I designed and developed the website section by section, improving the layout, styling, animations, and functionality throughout the development process.

## Main Features

- Modern dark-themed design with orange accents.
- Responsive navigation bar with a mobile hamburger menu.
- Animated hero section with an interactive background.
- About section with personal introduction and social links.
- Skills section with eight technology cards.
- Projects section featuring three website projects.
- Contact form connected to Formspree.
- Responsive footer with navigation and social links.
- CSS transitions, hover effects, and scroll-based animations.
- Reusable CSS variables and design tokens.
- Responsive layouts for desktop, tablet, and mobile screens.

## Website Sections

### 1. Home / Hero Section

The landing section introduces me and my work.

Features:
- SUBHAN.DEV branding.
- Main introduction and headline.
- Call-to-action buttons.
- HTML5, CSS3, and JavaScript technology labels.
- Developer workspace image.
- Animated Vanta.js CELLS background.
- Floating image animation.
- Latest video thumbnails linking to YouTube.

### 2. About Me

A personal introduction explaining my interests and development journey.

Features:
- About Me heading.
- Developer introduction.
- Links to selected projects and contact section.
- Social media links.
- Personal image.
- Animated background styling.

### 3. Skills & Technologies

A collection of eight technology cards showing my learning progress and future plans.

| Technology | Current status |
|---|---|
| HTML5 | Learned |
| CSS3 | Learned |
| JavaScript | Learning |
| React | Exploring |
| Python | Exploring |
| Flask | Planned |
| PHP | Planned |
| Django | Planned |

Each card includes a technology logo, its name, learning status, and a short explanation of its purpose.

### 4. Projects

A showcase of three front-end website projects.

**Project 01 — Coffee Website**
- Modern coffee shop landing page.
- Product and brand presentation.
- HTML5, CSS3, Flexbox, CSS Grid, and JavaScript.

**Project 02 — Fresh Juice Landing Page**
- Fresh juice promotional landing page.
- Product introduction and call-to-action elements.
- Animated gradient circles and scrolling indicator.
- HTML5, CSS3, responsive layouts, and animations.

**Project 03 — K-2 Spice Restaurant Website**
- Single-page restaurant website.
- Fixed translucent navigation.
- Animated hero section.
- Responsive menu grid.
- Glass-style visual effects and hover transitions.
- HTML5, CSS3, JavaScript, Flexbox, and CSS Grid.

### 5. Contact Section

A contact area for visitors who want to get in touch.

Features:
- Name field.
- Email field.
- Subject field.
- Message field.
- Form validation.
- Submission through Formspree.
- Success and error feedback.
- Email, phone, and social contact links.

### 6. Footer

The footer provides:
- SUBHAN.DEV branding.
- Short developer introduction.
- Quick navigation links.
- Social media links.
- Automatically updated copyright year.
- Back-to-top link.

---

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling, layouts, responsiveness, and animations |
| JavaScript | Interactivity and functionality |
| Three.js | 3D graphics foundation for the background effect |
| Vanta.js | Animated CELLS background |
| Formspree | Contact form submissions |
| Git | Version control |
| GitHub | Repository hosting |
| GitHub Codespaces | Cloud development environment |

### External Libraries

The project currently loads these libraries through CDN links:

- Three.js — r134
- Vanta.js — CELLS effect

No frontend framework or build system is required for the current implementation.

---

## Project Structure

```text
New-portfolio/
│
├── index.html
│
├── css/
│   ├── styles.css
│   ├── navbar.css
│   ├── hero.css
│   ├── about.css
│   ├── skills.css
│   ├── project.css
│   ├── contact.css
│   └── footer.css
│
├── js/
│   ├── vanta.js
│   ├── navbar.js
│   ├── footer.js
│   └── contact.js
│
├── images/
│   └── Website images, project previews,
│       technology logos, and social icons
│
├── .vscode/
├── .ipynb_checkpoints/
│
├── Portfolio-new ( structure ).excalidraw
├── Portfolio-new Latest ( structure ).excalidraw
├── Portfolio-new Latest ( structure ).zip
└── README.md
```

*The image directory contains the website's visual assets. The structure above highlights the main application files and folders.*

---

## Design System

The website uses CSS custom properties to maintain a consistent design.

### Color Palette

| Variable | Color |
|---|---|
| Brand Primary | `#EC5E27` |
| Brand Hover | `#FF7544` |
| Background Primary | `#111315` |
| Background Secondary | `#191C1F` |
| Card Background | `#202428` |
| Primary Text | `#FDFDF1` |
| Secondary Text | `#B8B8AF` |
| Border | `#30363B` |

### Typography

- Manrope — Headings
- Inter — Body text
- JetBrains Mono — Code-style text

### Responsive Design

CSS media queries adapt the layouts for different screen sizes.

- Desktop: Full navigation and multi-column layouts.
- Tablet: Adjusted spacing and component sizing.
- Mobile: Hamburger navigation and stacked content layouts.

---

## How to Run Locally

This is a static HTML, CSS, and JavaScript project.

### Option 1 — VS Code Live Server

1. Clone the repository:

```bash
git clone https://github.com/hussainbaig217-creator/New-portfolio.git
```

2. Open the project:

```bash
cd New-portfolio
```

3. Open the folder in Visual Studio Code:

```bash
code .
```

4. Install the Live Server extension if you do not already have it.
5. Right-click `index.html`.
6. Select **Open with Live Server**.

### Option 2 — Open Directly

You can also open `index.html` in a browser. A local development server is recommended for a more reliable testing experience.

---

## Development Timeline

| Milestone | Details |
|---|---|
| Initial setup | Project structure and first portfolio layout |
| Home section | Hero design, animations, and navigation |
| About section | Personal introduction and social links |
| Skills section | Technology cards and responsive styling |
| Projects section | Three project cards and presentation |
| Contact section | Form design, validation, and Formspree integration |
| Footer | Branding, navigation, and social links |
| Final stage | Responsive adjustments and project testing |

**Development period:** November–December 2026, based on the repository's commit history.

**Total development hours:** Not formally tracked.

---

## Learning Outcomes

Building this portfolio helped me practice and improve:

- Writing structured HTML.
- Understanding CSS Flexbox and Grid.
- Creating responsive layouts.
- Using CSS variables and reusable design tokens.
- Working with CSS animations and transitions.
- Writing JavaScript for interactive components.
- Implementing mobile navigation.
- Connecting a contact form to an external service.
- Organizing a multi-file front-end project.
- Using Git and GitHub for version control.
- Working with GitHub Codespaces.

Most importantly, this project helped me understand how separate website components work together to create a complete user experience.

---

## Future Improvements

Some improvements I would like to explore:

- Add more completed projects.
- Connect real GitHub repositories and live previews to project cards.
- Improve accessibility and keyboard navigation.
- Optimize images and loading performance.
- Add further interactive features.
- Continue improving the website as I learn new technologies.

---

## Connect With Me

- **GitHub:** [@hussainbaig217-creator](https://github.com/hussainbaig217-creator)
- **Instagram:** [@subhandev01](https://www.instagram.com/subhandev01/)
- **YouTube:** [TheSubhanGPT](https://www.youtube.com/@TheSubhanGPT)
- **LinkedIn:** [Subhan](https://www.linkedin.com/in/subhan-gpt/)

---

## Acknowledgements

This portfolio represents my learning, experimentation, and continuous improvement as a developer.

I believe that every project is an opportunity to learn something new, solve problems, and become better at what I do.

**Hard work always pays off.**

---

<p align="center">
  Built with HTML, CSS & JavaScript by <strong>Subhan</strong>.
</p>
