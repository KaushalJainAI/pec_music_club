# Project Structure for Beginners

Welcome to the **Music Club** project! If you are new to React, this guide will help you understand how the files and folders are organized and what each one does.

## 📂 Root Directories

- **`src/`**: This is where all the "source code" for the website lives. Almost all your work will happen here.
- **`public/`**: Contains static files like the website icon (`favicon.ico`) that don't change.
- **`documentation/`**: This folder contains guides and documentation for the project.
  - `project-structure.md`: This file.
  - `style.md`: Explains our development philosophy.
  - `checklist.md`: Tracks what we have done and what is next.
- **`discussion/`**: A place for team notes, ideas, and meeting summaries.
- **`node_modules/`**: Contains all the external "libraries" (helpers) that the project needs to run. You don't need to touch this!

---

## 🏗️ Inside the `src/` Folder

We follow a structured pattern to keep the code organized:

### 1. `src/api/`
Used for communicating with the backend (where the data lives). If you need to fetch a list of songs or users, the code for that goes here.

### 2. `src/assets/`
For images, fonts, and icons used in the app.

### 3. `src/components/`
The building blocks of the website. 
- **`src/components/ui/`**: Basic parts like buttons, inputs, and sliders.
- **`src/components/`**: Bigger parts like the `Navbar` (header) and `Footer`.

### 4. `src/context/`
Used for "Global State". For example, if you want to know if a user is logged in on every page of the site, that information is managed here.

### 5. `src/functions/`
Small, helpful code snippets that perform specific tasks, like formatting a date or a currency.

### 6. `src/hooks/`
Custom React "Hooks". These are specialized tools that help manage logic inside components.

### 7. `src/lib/`
Configuration for external tools. For example, the `utils.ts` file here helps combine styling classes.

### 8. `src/pages/`
Each file here represents a whole "Page" on the website (e.g., Home Page, Discover Page).

### 9. `src/types/`
Definitions for the data we use. It tells the computer exactly what a "Song" or a "User" object looks like.

---

## ⚙️ Configuration Files (Root)

- **`package.json`**: The instruction manual for the project. It lists all the libraries we use.
- **`App.tsx`**: The main "entry point" of the app. It's like the foundation of a house.
- **`index.css`**: The main styling file. It defines the colors and fonts (the "look and feel").
- **`vite.config.ts`**: Settings for the tool that builds and runs our app.
