# 🎓 Learn-Steer (SS Quiz Platform Frontend)

[![React Version](https://img.shields.io/badge/React-19.2.0-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite Version](https://img.shields.io/badge/Vite-7.2.4-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.19-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![State Management](https://img.shields.io/badge/Zustand-5.0.10-brown?logo=redux&logoColor=white)](https://github.com/pmndrs/zustand)
[![KaTeX Math](https://img.shields.io/badge/KaTeX-LaTeX%20Math-007ACC?logo=latex&logoColor=white)](https://katex.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

> **Learn-Steer** is an open, modern, and high-performance web learning and exam preparation platform developed by **Sasnaka Sansada**. It is tailored for Sri Lankan G.C.E. Advanced Level (A/L) students across all streams (Physical Science, Bio Science, Commerce, Technology, and Arts).

---

## 📑 Table of Contents

- [Vision & Architecture](#-vision--architecture)
- [Key Features](#-key-features)
- [Technology Stack](#-technology-stack)
- [Project Directory Structure](#-project-directory-structure)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Configuration](#environment-configuration)
  - [Development Server](#development-server)
  - [Production Build](#production-build)
- [Responsive Design & Breakpoints](#-responsive-design--breakpoints)
- [Math & LaTeX Rendering](#-math--latex-rendering)
- [State Management & Data Persistence](#-state-management--data-persistence)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🌟 Vision & Architecture

Sri Lankan students often face intermittent connectivity and varied device specifications. **Learn-Steer** was designed from the ground up with the following engineering principles:

* **Bulk Fetch Architecture**: Questions and exam assets are loaded in batches at the start of a quiz session, allowing seamless offline completion without per-question latency.
* **Low-Bandwidth Optimization**: Lightweight payloads, optimized assets, and client-side caching ensure smooth operation even on 3G and rural connections.
* **Local Storage Redundancy**: Student profiles, active attempt progress, and session states are safely preserved in `localStorage` (`sasnaka_user`, `sasnaka_token`) to survive page reloads and network drops.

---

## 🚀 Key Features

### 📝 Timed MCQ Exam Room & Quizzes
* Full-screen, distraction-free examination environment.
* Real-time timer with autosave and timeout auto-submission.
* Interactive question navigation drawer with question status indicators (Answered, Flagged, Unvisited).
* Subject-specific categorized quizzes with smooth transitions and difficulty ratings.

### 🧮 Native Mathematical & Scientific Notation (LaTeX / KaTeX)
* Integrated KaTeX rendering supporting complex equations, chemical reactions, matrices, and symbols directly in questions and solution rationales.

### 📊 Comprehensive Student Dashboard
* Visual syllabus progress circles and target trackers.
* Island Rank tracking and Day Streak counters with gamified XP badges.
* Weekly leaderboards to promote healthy academic competition.

### 🔐 Authentication & Profile Management
* Dual authentication support: Standard Email/Phone + Password and one-click Google OAuth (Google Identity Services).
* Automatic user profile caching with multi-field fallback resolution (`picture`, `avatar`, `profile_picture`).
* Profile management page allowing students to update their stream, medium, school, and contact details.

### 📱 Responsive Adaptive Navigation
* Dynamic header that adapts across desktop, tablet, and mobile breakpoints.
* Dedicated side drawer navigation on screen sizes `< 1350px` containing:
  1. Student Profile & Initials badge
  2. Island Rank status
  3. Day Streak tracker
  4. Notifications indicator
  5. Session Log Out

---

## 🛠️ Technology Stack

| Category | Technology | Purpose |
| :--- | :--- | :--- |
| **Core Framework** | [React 19](https://react.dev/) | Component architecture and state management |
| **Bundler & Tooling** | [Vite 7](https://vitejs.dev/) | Lightning-fast HMR and production bundling |
| **Styling & Design** | [Tailwind CSS 3.4](https://tailwindcss.com/) | Utility-first responsive design system |
| **Routing** | [React Router 7](https://reactrouter.com/) | Client-side routing and layout rendering |
| **State Management** | [Zustand 5](https://github.com/pmndrs/zustand) | Minimalist, high-performance global state store |
| **Math & LaTeX** | [KaTeX](https://katex.org/), `react-katex`, `remark-math` | High-speed client-side scientific typesetting |
| **Animations** | [Lottie Web](https://airbnb.io/lottie/) | Lightweight, vector-based interactive JSON animations |
| **Icons** | [Lucide React](https://lucide.dev/), [React Icons](https://react-icons.github.io/react-icons/) | Crisp, lightweight SVG iconography |
| **Analytics** | [@vercel/analytics](https://vercel.com/analytics), Speed Insights | Real-time performance and user telemetry |

---

## 📂 Project Directory Structure

```text
ss-quiz-platform-frontend/
├── index.html                 # Main HTML entrypoint
├── package.json               # Dependencies, scripts, and metadata
├── tailwind.config.js         # Custom theme colors, fonts, and responsive breakpoints
├── vite.config.js             # Vite compiler configuration
├── src/
│   ├── main.jsx               # Application bootstrap
│   ├── App.jsx                # Global routes and analytics providers
│   ├── index.css              # Global styles, fonts, and Tailwind directives
│   ├── assets/                # Static images, branding graphics, and Lottie animations
│   │   ├── lottie/            # JSON animations (reading, gaming, research, dev)
│   │   └── ...
│   ├── components/            # Reusable UI components
│   │   ├── BrandCard.jsx      # Learn-Steer logo and badge card
│   │   ├── ExamInterface.jsx  # MCQ test engine component
│   │   ├── FloatingWhatsapp.jsx # Student support WhatsApp shortcut
│   │   ├── Login.jsx          # Dual-auth modal and Google Sign-In wrapper
│   │   ├── LottiePlayer.jsx   # Dynamic Lottie animation renderer
│   │   ├── Navbar.jsx         # Public landing navigation
│   │   ├── Navbar_2.jsx       # Authenticated app header with responsive drawer
│   │   └── SideBarLayout.jsx  # Student portal layout with collapsible sidebar
│   ├── pages/                 # Full-page route views
│   │   ├── Dashboard.jsx      # Student overview, syllabus progress, and leaderboard
│   │   ├── Quiz.jsx           # Categorized quiz browse and selection interface
│   │   ├── MCQExamRoom.jsx    # Live examination assessment interface
│   │   ├── Profile.jsx        # Student profile and academic settings
│   │   ├── UserRegister.jsx   # Multi-field student registration form
│   │   ├── LandingPage.jsx    # Public portal home page
│   │   ├── ComingSoon.jsx     # Modern placeholder with randomized Lottie animations
│   │   └── ...
│   └── services/              # API communications and client state
│       └── api.js             # Centralized fetch wrapper for backend endpoints
```

---

## 🚦 Getting Started

### Prerequisites

Ensure you have the following installed on your machine:
* **Node.js** `v18.0.0` or higher ([Download Node.js](https://nodejs.org/))
* **npm** `v9.0.0` or higher (comes bundled with Node.js)
* **Git** ([Download Git](https://git-scm.com/))

### Installation

1. Clone the repository to your local machine:
   ```bash
   git clone https://github.com/sasnaka-learnsteer/ss-quiz-platform-frontend.git
   cd ss-quiz-platform-frontend
   ```

2. Install the project dependencies:
   ```bash
   npm install
   ```

### Environment Configuration

Create a `.env` file in the root directory and configure the backend URL and OAuth keys:

```bash
cp .env.example .env
```

| Variable | Description | Example / Default |
| :--- | :--- | :--- |
| `VITE_API_BASE_URL` | Base endpoint for the Learn-Steer Backend API | `https://api.learnsteer.lk/api/v1` or `http://localhost:8080/api/v1` |
| `VITE_GOOGLE_CLIENT_ID` | Google OAuth Client ID for GIS Sign-In | `xxxxxxxxxxxx.apps.googleusercontent.com` |

### Development Server

Run the local Vite development server:

```bash
npm run dev
```

The application will be accessible at:
```text
http://localhost:5173
```

### Production Build

To compile and optimize the assets for production:

```bash
npm run build
```

To locally preview the generated production build (`dist/` directory):

```bash
npm run preview
```

---

## 📐 Responsive Design & Breakpoints

Learn-Steer uses custom responsive breakpoints configured in `tailwind.config.js` to ensure optimal usability from small mobile displays up to ultra-wide desktop monitors:

* **Mobile (`< 768px`)**: Top navigation collapses into an intuitive mobile header with direct access to the side navigation drawer.
* **Tablet / Laptop (`768px - 1349px`)**: Top bar features the brand logo and core navigation links (`Dashboard`, `Subjects`, `Exams`, `Quiz`, `Resources`). Secondary user items (Rank, Streak, Notifications, Profile, Logout) stay safely accessible in the side drawer to prevent header collisions.
* **Wide Desktop (`nav-desktop: 1350px+`)**: Full-width expansive layout displaying all navigation links, streak metrics, ranking pills, notification controls, and the student profile pill concurrently.

---

## 📐 Math & LaTeX Rendering

Questions and explanations support inline and block math formatting through **KaTeX**:

* **Inline Math**: Wraps equations using standard LaTeX syntax `$E = mc^2$` or `\( ... \)`.
* **Block Equations**: Displayed centered using `$$ ... $$` or `\[ ... \]`.
* Supported by `rehype-katex` and `remark-math` with font assets pre-bundled for fast loading.

---

## 🔒 State Management & Data Persistence

* **Session Token**: Saved in `localStorage.getItem('sasnaka_token')`.
* **Profile Cache**: Cached under `localStorage.getItem('sasnaka_user')`.
* **Reactive Sync**: Components listen for both `storage` events and custom `sasnaka_user_updated` window events, ensuring instant UI updates across tabs and views without requiring a hard refresh.

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository.
2. Create your feature branch (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m 'feat: Add amazing new feature'`).
4. Push to the branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

---

## 📄 License

This project is licensed under the **MIT License**.

Developed with ❤️ for the students of Sri Lanka by **[Sasnaka Sansada](https://sasnaka.org)**.
