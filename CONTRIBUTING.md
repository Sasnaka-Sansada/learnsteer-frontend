# Contributing to SS Quiz Platform (Frontend)

Welcome to the team! 👋  
This document outlines the standards and workflows we follow to ensure our code remains clean, scalable, and conflict-free. As we are a team of 6, strictly adhering to these guidelines is crucial.

---

## 🛠️ Tech Stack & Architecture

* **Framework:** React (Vite)
* **Styling:** Tailwind CSS (Utility-first)
* **State Management:** Zustand (Global store)
* **Networking:** Axios (Centralized client)
* **Architecture:** Feature-First (`src/features/`)

---

## 🌳 Git Workflow & Branching Strategy

We use the **Feature Branch Workflow** with a `development` branch.
> 🛑 **CRITICAL:** Never push directly to the `main` or `development` branch.
> 🚀 **Deployments:** The `main` branch is reserved for production deployments.

### 1. Branch Naming Convention
Always name your branch based on the type of work:

* `feat/short-description` → New features (e.g., `feat/login-page`, `feat/quiz-timer`)
* `fix/short-description` → Bug fixes (e.g., `fix/mobile-nav`)
* `refactor/short-description` → Code cleanup (e.g., `refactor/api-structure`)
* `style/short-description` → CSS/UI tweaks (e.g., `style/dark-mode`)

### 2. Development Cycle (Step-by-Step)

**Step 1: Sync with Development**
Before writing a single line of code, ensure you have the latest updates from `development`.
```bash
git checkout development
git pull origin development
```

**Step 2: Create Your Branch**
Create your feature branch off `development`.
```bash
git checkout -b feat/your-feature-name
```

**Step 3: Commit Often**
Write clear, descriptive commit messages.
```bash
git add .
git commit -m "feat: add validation logic to login form"
```

**Step 4: Push & PR**
Push your branch to GitHub and open a Pull Request (PR) against `development`.
```bash
git push -u origin feat/your-feature-name
```

---

## 📂 Project Structure Rules
We follow a Feature-Based directory structure. Please place files where they belong.

```text
src/
├── api/                  # Global Axios setup (axiosClient.js)
├── components/           # SHARED UI components (Buttons, Loaders, Inputs)
├── features/             # FEATURE MODULES (The core logic)
│   ├── auth/             # Auth related (Login, Register pages)
│   └── quiz/             # Quiz related (QuestionCard, ScoreBoard)
├── store/                # Global Zustand stores
└── routes/               # Routing configuration
```

**Rule of Thumb:**
* Is the component used only in the Quiz? → Put it in `src/features/quiz/components/`.
* Is the component used in both Quiz and Auth? → Put it in `src/components/`.

---

## 🎨 Coding Standards

### Styling (Tailwind CSS)
Use utility classes directly in JSX.
Avoid creating `.css` files unless absolutely necessary for complex animations.

✅ `<div className="bg-blue-500 text-white p-4 rounded">`

❌ `<div className="my-custom-card">` (with separate CSS file)

### State Management (Zustand)
* Use `useState` for local UI state (e.g., toggling a dropdown).
* Use Zustand (`src/store/`) for shared data (e.g., User Profile, Quiz Score).
* Do not use Redux or Context API without approval.

### API Calls
Never use raw `fetch` or `axios` in components.
Always import the pre-configured client:

```javascript
import apiClient from '@/api/axiosClient';
// Usage: await apiClient.get('/endpoint');
```

---

## ✅ Definition of Done (DoD)
Before requesting a review, ensure your PR meets these criteria:

- [ ] **No Console Errors:** Check the browser DevTools console.
- [ ] **Responsive:** The UI looks good on mobile (375px) and desktop.
- [ ] **Clean Code:** Remove `console.log`, commented-out code, and unused imports.
- [ ] **Functional:** The feature works as described in the task.

---

## 🆘 Getting Help
**The 15-Minute Rule:** If you are stuck on an error for more than 15 minutes, stop struggling alone.

1. Take a screenshot of the error.
2. Copy the relevant code snippet.
3. Post it in the team chat.

Happy Coding! 🚀
