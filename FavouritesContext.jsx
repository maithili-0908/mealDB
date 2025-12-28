import { createContext, useContext, useEffect, useState } from "react";

const FavouritesContext = createContext();
const STORAGE_KEY = "mealdb_favourites";

export const FavouritesProvider = ({ children }) => {
  const [favourites, setFavourites] = useState(
    JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favourites));
  }, [favourites]);

  const toggle = (meal) => {
    setFavourites((prev) =>
      prev.some((m) => m.idMeal === meal.idMeal)
        ? prev.filter((m) => m.idMeal !== meal.idMeal)
        : [...prev, meal]
    );
  };

  const isFavourite = (id) =>
    favourites.some((m) => m.idMeal === id);

  return (
    <FavouritesContext.Provider value={{ favourites, toggle, isFavourite }}>
      {children}
    </FavouritesContext.Provider>
  );
};

export const useFavourites = () => useContext(FavouritesContext);