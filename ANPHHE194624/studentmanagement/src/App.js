import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Students from './pages/Students';
import StudentDetail from './pages/StudentDetail';
import students from './data/student';
import useFavorites from './hooks/useFavorites';

function AppContent() {
  const { favorites, toggleFavorite } = useFavorites();

  return (
    <>
      <Navbar favoriteCount={favorites.length} />
      <Routes>
        <Route path="/" element={<Home students={students} />} />
        <Route
          path="/students"
          element={
            <Students
              students={students}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
            />
          }
        />
        <Route
          path="/favorites"
          element={
            <Students
              students={students}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
              favoritesOnly={true}
            />
          }
        />
        <Route
          path="/students/:id"
          element={<StudentDetail students={students} />}
        />
        <Route path="*" element={<main className="container empty-state"><h2>Page not found</h2></main>} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}