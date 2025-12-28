import React from "react";
import { useFavourites } from "../Context/FavouritesContext";
import MealCard from "../Components/MealCard";
import { Link } from "react-router-dom";

const Favourite = () => {
  const { favourites } = useFavourites();

  return (
    <div className="max-w-6xl mx-auto p-4 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-semibold mb-6 text-red-500">
        Favourite Meals
      </h1>

      {favourites.length === 0 ? (
        <p className="text-2xl font-serif">
          You haven't added any favourite meals yet !{" "}<br/>
          <Link to="/" className="text-blue-500  align-middle underline">
           Click here to  Explore Now
          </Link>
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {favourites.map((meal) => (
            <MealCard key={meal.idMeal} meal={meal} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Favourite;