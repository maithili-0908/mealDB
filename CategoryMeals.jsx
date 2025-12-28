import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchMealsByCategories } from "../Api/Mealdb";
import LoadingSpinner from "../Components/LoadingSpinner";
import MealCard from "../Components/MealCard";

const CategoryMeals = () => {
  const { category } = useParams();
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchMealsByCategories(category)
      .then((res) => setMeals(res.data.meals || []))
      .catch(console.log)
      .finally(() => setLoading(false));
  }, [category]);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="text-3xl font-bold capitalize mb-6">
        {category} Meals
      </h1>

      {meals.length === 0 ? (
        <p className="text-center text-gray-600">No Meals Found</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {meals.map((meal) => (
            <MealCard key={meal.idMeal} meal={meal} />
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryMeals;