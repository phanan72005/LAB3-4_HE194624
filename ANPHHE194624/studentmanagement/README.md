# Student Management System - FER202

This version follows the requested Create React App folder structure and uses Bootstrap 5 for the UI.

## Run
```bash
npm install
npm start
```
Open http://localhost:3000.

## Structure
- public/index.html
- src/components: Navbar, StudentCard, Pagination
- src/data/student.js: original supplied student data
- src/hooks/useFavorites.js: useState, useEffect and LocalStorage
- src/pages: Home, Students, StudentDetail
- src/App.js
- src/index.js
- package.json

## Features
Home statistics, student list, case-insensitive search, major filter, GPA sorting,
5 students per page, student detail, favorites saved in LocalStorage.
