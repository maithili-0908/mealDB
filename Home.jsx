import React, { useState, useEffect } from 'react';
import LoadingSpinner from "../Components/LoadingSpinner";
import { fetchCategories } from "../Api/Mealdb";
import { Link } from 'react-router-dom';

const Home = () => {
  const [Categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories()
      .then((res) => setCategories(res.data.categories))
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="max-w-6xl mx-auto p-3">
      <div className="text-center mb-10 mt-2">
        <h1 className="text-2xl md:text-3xl font-semibold text-red-800 tracking-tight">
          Browse Meal categories
        </h1>
        <p className="mt-3 text-lg text-gray-700 font-semibold">
          Discover delicious recipes
        </p>
        <div className="mt-4 flex justify-center">
          <div className="h-1 w-24 bg-red-500 rounded-full" />
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {Categories?.map((cat) => (
          <Link to = {`/category/${cat.strCategory}`}key={cat.idCategory} className="group cursor-pointer">
            <img
              src={cat.strCategoryThumb}
              alt={cat.strCategory}
              className="w-full rounded-lg shadow group-hover:shadow-2xl transition"
            />
            <p className="mt-2 font-medium text-center">
              {cat.strCategory}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Home;