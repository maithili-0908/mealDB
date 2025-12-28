import { useEffect, useState } from "react";

const STORAGE_KEY = "mealdb_favourites";

const loadFavouritesFromStorage = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.log("Failed to parse favourites from localStorage", err);
    return [];
  }
};

export default function useFavourites() {
  const [favorites, setFavorites] = useState(loadFavouritesFromStorage);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch (err) {
      console.log("Failed to save favourites", err);
    }
  }, [favorites]);

  const toggle = (meal) => {
    setFavorites((prev) => {
      const exists = prev.some((m) => m.idMeal === meal.idMeal);
      return exists
        ? prev.filter((m) => m.idMeal !== meal.idMeal)
        : [...prev, meal];
    });
  };

  const isFavourite = (meal) =>
    favorites.some((m) => m.idMeal === meal.idMeal);

  return { favorites, toggle, isFavourite };
}