import { useEffect, useState } from 'react';

export default function useFavorites() {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('student-favorites');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('student-favorites', JSON.stringify(favorites));
  }, [favorites]);

  function toggleFavorite(studentId) {
    if (favorites.includes(studentId)) {
      setFavorites(favorites.filter((id) => id !== studentId));
    } else {
      setFavorites([...favorites, studentId]);
    }
  }

  return { favorites, toggleFavorite };
}