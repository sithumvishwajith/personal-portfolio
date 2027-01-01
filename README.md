# Sithum Bimsara - Personal Portfolio

**Live Demo:** [https://www.sithumbimsara.com](https://www.sithumbimsara.com)

![Portfolio Preview](./public/portfolio-preview.png)

A modern, responsive personal portfolio website built to showcase my background in Data Science and Analytics. This portfolio highlights my projects, technical skills, experience, and certificates, demonstrating my passion for unlocking insights and building intelligent models through mathematical rigor.

## Features

- **Responsive Design**: Fully responsive layout that looks great on devices of all sizes (desktop, tablet, and mobile).
- **Modern UI (Midnight Tech)**: Minimal, dark graphite interface (`#080D13` / `#0C141C` / `#111C25`) with Electric Teal (`#20C9B0`) and Sky Blue (`#38BDF8`) accents, subtle borders, and `prefers-reduced-motion`-safe animations.
- **Typography**: `Lora` display headings, `Outfit` body text, and `JetBrains Mono` for technical labels, tags, and dates.
- **Sections Included**:
  - **Hero**: Introduction, domain badges, profile portrait, professional links, and CV download.
  - **About**: Key highlights, background summary, and professional standards.
  - **Skills**: Organized into Programming Languages, Data Analytics, Machine Learning, Deep Learning, Databases, and Development Tools.
  - **Projects**: Filterable showcase of data science and ML projects with visible links to source code and live demos.
  - **Certificates**: Professional certifications with credential verification links.
  - **Contact**: Direct contact details, Web3Forms-powered contact form with validation, and social links (LinkedIn, GitHub, Kaggle).
  - **Footer**: Minimal navigation and social links (Facebook, Instagram, X).
- **Custom Branding**: Electric Teal `SB` SVG favicon and updated PWA manifest matching the Midnight Tech palette.

## Technologies Used

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: Vanilla CSS (CSS Variables, Flexbox/Grid, Animations)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Linting**: ESLint

## Getting Started

Follow these instructions to set up the project locally on your machine.

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/sithumvishwajith/personal-portfolio.git
   ```
2. Navigate into the project directory:
   ```bash
   cd personal-portfolio
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```

### Running Locally

To start the development server, run:
```bash
npm run dev
```
The application will be available at `http://localhost:5173/`.

## Available Scripts

In the project directory, you can run:

- `npm run dev`: Starts the development server with Hot Module Replacement (HMR).
- `npm run build`: Builds the app for production to the `dist` folder.
- `npm run lint`: Runs ESLint to check for code quality and formatting issues.
- `npm run preview`: Bootstraps a local server to preview the production build.

## Project Structure

```
src/
├── assets/          # Static assets (profile portrait, images)
├── components/      # React components (Navbar, Hero, About, Skills, Projects, Certificates, Contact, Footer, BrandIcons)
├── utils/           # Section navigation routing and scroll-reveal hook
├── App.css          # Legacy template styles
├── App.jsx          # Root application component
├── index.css        # Centralized Midnight Tech design tokens and global styles
└── main.jsx         # Application entry point
```

## License

&copy; Sithum Bimsara. All rights reserved.
