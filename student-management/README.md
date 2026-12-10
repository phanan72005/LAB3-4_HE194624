# Student Management System - Lab 3

## Run
1. Open this folder in VS Code.
2. Open Terminal and run `npm install`.
3. Run `npm start` (or `npm run dev`).
4. Open the localhost URL shown by Vite (normally http://localhost:5173).

## Structure
- `src/assets/logo.png`
- `src/components/Navbar.jsx`
- `src/components/StudentCard.jsx`
- `src/components/Pagination.jsx`
- `src/data/student.js` (the exact data file supplied)
- `src/hooks/useFavorites.js`
- `src/pages/Home.jsx`
- `src/pages/Students.jsx`
- `src/pages/StudentDetail.jsx`
- `src/App.jsx`
- `src/index.js`

## Implemented
Home statistics, student cards rendered with `map()`, case-insensitive search, major filter, GPA sort, five-per-page pagination, detail page by student ID, and favorites persisted in LocalStorage.

The supplied data contains 31 students: SE = 12, BA = 10, MC = 9. The data has been kept unchanged.
