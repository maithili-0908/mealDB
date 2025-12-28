import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useFavourites } from "../Context/FavouritesContext";
import { fetchMealsById } from "../Api/Mealdb";
import LoadingSpinner from "../Components/LoadingSpinner";
import FavButton from "../Components/FavButton";

const MealDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);

  const { toggle, isFavourite } = useFavourites();

  useEffect(() => {
    setLoading(true);
    fetchMealsById(id)
      .then((res) => setMeal(res.data.meals?.[0] || null))
      .catch(console.log)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <LoadingSpinner />;

  if (!meal)
    return (
      <p className="text-center text-xl mt-20 text-gray-700">
        Meal not found!
      </p>
    );

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ing?.trim()) ingredients.push(`${measure} ${ing}`);
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-10">

      {}
      <button
        onClick={() => navigate("/")}
        className="text-white bg-red-600 rounded hover:text-red-600 px-6 py-3font-medium flex items-center gap-4 justify-items-center"
      >
        ← Back to Recipes
      </button>

      <h1 className="text-2xl md:text-3xl font-semibold text-red-500 text-center">
        {meal.strMeal}
      </h1>

      <div className="grid md:grid-cols-2 gap-10">
        <div className="relative">
          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            className="w-full rounded shadow-sm"
          />

          <FavButton
            meal={meal}
            onToggle={toggle}
            isFav={isFavourite(meal.idMeal)}
          />
        </div>

        <div className="space-y-6">
          <div className="flex gap-4 text-sm">
            <span className="px-4 py-2 bg-blue-100 text-blue-600 rounded-full font-medium">
              {meal.strArea}
            </span>
            <span className="px-4 py-2 bg-green-100 text-green-600 rounded-full font-medium">
              {meal.strCategory}
            </span>
          </div>

          <h2 className="text-2xl font-semibold text-gray-700">
            Ingredients
          </h2>

          <ul className="space-y-2">
            {ingredients.map((item, index) => (
              <li className="flex gap-3 items-center" key={index}>
                <span className="text-blue-600">•</span>
                <span className="text-gray-600">{item}</span>
              </li>
            ))}
          </ul>

          {meal.strYoutube && (
            <a
              href={meal.strYoutube}
              target="_blank"
              rel="noreferrer"
              className="inline-block bg-red-500 text-white px-4 py-2 rounded font-medium hover:bg-red-400 transition"
            >
              Watch Video
            </a>
          )}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-8">
        <h2 className="text-2xl font-semibold text-green-600 mb-6">
          Instructions
        </h2>
        <p className="text-gray-700 leading-relaxed">
          {meal.strInstructions}
        </p>
      </div>
    </div>
  );
};

export default MealDetails;