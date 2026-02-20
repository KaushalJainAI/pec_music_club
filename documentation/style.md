# Development Style Guide

To maintain the high standards of the **Music Club** project, we follow a specific "Documentation-First" style of work. This ensures that the codebase remains scalable, professional, and easy for new contributors to understand.

## 📜 The Golden Rule

> [!IMPORTANT]
> **Always update the `README.md` and the relevant documentation files for EACH and EVERY commit.**
> If your code change affects functionality, structure, or project rules, the documentation MUST reflect that change before you push.

---

## 💻 Tech Stack Philosophy

### 1. TypeScript Strictness
- Define types and interfaces for everything in `src/types/`.
- Avoid `any`. Use strict typing to catch errors during development.

### 2. Modern CSS (Tailwind v4)
- Use standard Tailwind v4 classes.
- Follow the design system defined in `src/index.css`.
- Avoid "inline" styles; use utility classes or the `@theme` variable system.

### 3. Modular Architecture
- Keep components small and focused.
- Reusable UI primitives go to `src/components/ui/`.
- Feature-specific logic goes to `src/components/` or `src/functions/`.

---

## 🔄 Workflow Style

1.  **Draft**: Plan your feature and update the `documentation/checklist.md` if needed.
2.  **Develop**: Write clean, modular code.
3.  **Document**: Update `README.md`, `style.md`, or create a new file in `documentation/` as you write the code.
4.  **Verify**: Run `npm run build` to ensure no errors were introduced.
5.  **Commit**: 
    *   Commit your code and its documentation together.
    *   Write a **comprehensive commit message** that provides a clear overview of all changes in that specific commit.

---

*By following this style, we ensure that Music Club remains a premium, world-class project.*
