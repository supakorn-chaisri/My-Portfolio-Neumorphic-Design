# My-Portfolio-Neumorphic-Design

## Overview
A modern portfolio website showcasing projects and experience using a sleek **Neumorphic** design aesthetic. Built with Next.js, TypeScript, and Tailwind CSS, the application follows **Atomic Design** principles and a feature‑bounded architecture for maintainability and scalability.

## Features
- Neumorphic UI components (atoms, molecules, organisms)
- Feature‑based module organization (`src/features/`)
- Responsive layout with dark‑mode support
- TypeScript‑strict typing throughout the codebase
- Easy extensibility for adding new portfolio sections

## Tech Stack
- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript 5
- **UI**: React 18, Tailwind CSS (custom Neumorphic theme)
- **Styling**: CSS Modules & Tailwind utilities
- **Package Manager**: npm or yarn

## Getting Started
```bash
# Clone the repository
git clone <repo-url>

# Navigate to project directory
cd My-Portfolio-Neumorphic-Design

# Install dependencies
npm install
# or
yarn install

# Run the development server
npm run dev
# or
yarn dev
```
Open `http://localhost:3000` in your browser to view the portfolio.

## Project Structure
```
src/
├── app/                 # Next.js app router (pages, layouts)
├── components/          # Global shared UI (atoms, molecules, organisms)
│   ├── atoms/
│   ├── molecules/
│   └── organisms/
├── features/            # Feature‑bounded modules
│   ├── profile/        # User profile section
│   │   └── ...
│   └── portfolio/      # Projects, experience, etc.
└── styles/             # Global Tailwind & CSS files
```
All feature modules expose a public API via an `index.ts` barrel file; other parts of the app import from `@/features/<feature>`.

## Design Guidelines
- **Atomic Design**: Build UI from atoms → molecules → organisms.
- **Neumorphic Styling**: Use soft shadows, light sources, and subtle depth to achieve a tactile feel.
- **Feature Isolation**: No cross‑feature imports; interact through public APIs.
- **Type Safety**: All components have explicit TypeScript interfaces; avoid `any`.

## Contributing
Contributions are welcome! Please follow the project’s coding conventions:
1. Fork the repository.
2. Create a feature branch.
3. Ensure added components adhere to atomic design and feature boundaries.
4. Run `npm run lint && npm run test` before submitting a PR.

## License
MIT License – see [LICENSE](LICENSE) for details.
