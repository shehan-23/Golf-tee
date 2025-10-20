import React, { createContext, useContext, useState } from 'react';

export type FavoriteCourse = {
  id: string;
  name: string;
  location: string;
  icon: string;
};

export type FavoritesContextType = {
  favorites: FavoriteCourse[];
  addFavorite: (course: FavoriteCourse) => void;
  removeFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
};

export const FavoritesContext = createContext<FavoritesContextType>({
  favorites: [],
  addFavorite: () => {},
  removeFavorite: () => {},
  isFavorite: () => false,
});

export const useFavorites = () => useContext(FavoritesContext);

export const FavoritesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [favorites, setFavorites] = useState<FavoriteCourse[]>([]);

  const addFavorite = (course: FavoriteCourse) => {
    setFavorites(prev => prev.some(c => c.id === course.id) ? prev : [...prev, course]);
  };

  const removeFavorite = (id: string) => {
    setFavorites(prev => prev.filter(c => c.id !== id));
  };

  const isFavorite = (id: string) => favorites.some(c => c.id === id);

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};
