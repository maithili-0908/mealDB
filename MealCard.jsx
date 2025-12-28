import { Link } from "react-router-dom";
import FavButton from "./FavButton";
import { useFavourites } from "../Context/FavouritesContext";

const MealCard = ({ meal }) => {
  const { toggle, isFavourite } = useFavourites();

  return (
    <div className="relative">
      <FavButton
        meal={meal}
        onToggle={toggle}
        isFav={isFavourite(meal.idMeal)}
      />

      <Link
        to={`/meal/${meal.idMeal}`}
        className="block rounded overflow-hidden shadow hover:shadow-lg transition"
      >
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          className="w-full h-48 object-cover"
        />
        <div className="p-3 text-center">
          <p className="font-medium text-gray-800 truncate">
            {meal.strMeal}
          </p>
        </div>
      </Link>
    </div>
  );
};

export default MealCard;