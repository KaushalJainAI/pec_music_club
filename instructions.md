# Contribution & Git Workflow Instructions

To maintain a stable and professional codebase, all contributors must follow these rules strictly.

### 🛑 Critical Git Rules

1.  **Never commit directly to `main` or `develop`**:
    *   These branches are protected.
    *   Direct commits to these branches will be rejected.
2.  **The Golden Rule: Documentation-First**:
    *   **Always update the `README.md` and relevant documentation files for EACH commit.**
    *   No feature is considered "complete" until its documentation is updated.
3.  **Regular Commits**:
    *   Commit your changes frequently during development.
    *   Do not wait to bundle large sets of changes into a single massive commit.
4.  **Comprehensive Commit Messages**:
    *   Each commit must have a clear, summary-level message.
    *   Describe *what* changed and *why*.
    *   *Example:* `feat(navbar): add search functionality and update mobile layout`
5.  **Branch Ownership**:
    *   Only **Kaushal Jain** (@KaushalJainAI) is authorized to commit to the `develop` branch.
    *   Only code that has been tested and is ready for production will be moved from `develop` to `main`.

---

## 🛠️ How to Contribute

If you want to add a feature or fix a bug, follow this workflow:

1.  **Pull the latest code**: Always start by pulling the latest changes from the `develop` branch.
    ```bash
    git checkout develop
    git pull origin develop
    ```
2.  **Create a Feature Branch**: Create a new branch from `develop`. Name it after the feature or task you are working on.
    *   *Bad Name:* `fix-bug`, `update-code`
    *   *Good Name:* `feature/user-authentication`, `bugfix/navbar-mobile-alignment`
    ```bash
    git checkout -b feature/your-feature-name
    ```
3.  **Work and Commit**: Make your changes and commit them with descriptive messages.
4.  **Testing**: Ensure that your changes are thoroughly tested locally. Run `npm run build` to verify there are no compilation errors.
5.  **Submission**: Once you are finished and have verified your work, push your branch and notify **Kaushal Jain**.
    ```bash
    git push origin feature/your-feature-name
    ```
6.  **Merging**: Kaushal will review your code and merge it into `develop` once you confirm the feature is fully tested and functional.

---

## 📝 Code Standards

*   **TypeScript**: Use proper types. Avoid using `any` unless absolutely necessary.
*   **Tailwind CSS**: Follow the established design tokens in `src/index.css`.
*   **Documentation**: If you create a new component or complex logic, add a brief explanation in the `documentation/` folder if needed.
*   **Clean Code**: Remove all `console.log` statements and commented-out code before submitting your branch.

---

*Thank you for contributing to Music Club!*
