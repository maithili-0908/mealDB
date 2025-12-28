import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import LoadingSpinner from "../Components/LoadingSpinner";
import { SearchMeals } from "../Api/Mealdb";
import MealCard from "../Components/MealCard";

const SearchResult = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const category = searchParams.get("category") || "All";

  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!query) {
      setMeals([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    SearchMeals(query)
      .then((res) => {
        let results = res.data.meals || [];

        // 🔥 Category Filter Logic
        if (category !== "All") {
          results = results.filter(
            (meal) => meal.strCategory === category
          );
        }

        setMeals(results);
      })
      .catch(console.log)
      .finally(() => setLoading(false));
  }, [query, category]);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="text-3xl font-semibold mb-6">
        Results for "{query}" {category !== "All" && `in ${category}`}
      </h1>

      {meals.length === 0 ? (
        <p className="text-gray-600 text-lg">No meals found 🍽️</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {meals.map((meal) => (
            <MealCard key={meal.idMeal} meal={meal} />
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchResult;