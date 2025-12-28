import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { fetchCategories } from "../Api/Mealdb";

const Header = () => {
  const [query, setQuery] = useState("");
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const navigate = useNavigate();

  useEffect(() => {
    fetchCategories()
      .then((res) => setCategories(res.data.categories || []))
      .catch(console.log);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();

    navigate(
      `/search?q=${encodeURIComponent(query)}&category=${selectedCategory}`
    );
  };

  return (
    <header className="w-full z-50 bg-red-500 text-white p-3 shadow">
      <nav className="max-w-6xl mx-auto flex flex-col sm:flex-row gap-4 justify-between items-center">
        
        {/* Logo & Links */}
        <div className="flex gap-6 items-center">
          <Link to="/" className="font-bold text-4xl">
            MealDB
          </Link>
          <Link className="font-medium text-2xl" to="/">
            Home
          </Link>
          <Link className="font-medium text-2xl" to="/favourites">
            Favourites
          </Link>
        </div>

        {/* Search Form */}
        <form onSubmit={handleSearch} className="flex gap-2 items-center">
          
          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-1  bg-white rounded text-gray-900"
          >
            <option value="All">All</option>
            {categories.map((cat) => (
              <option key={cat.idCategory} value={cat.strCategory}>
                {cat.strCategory}
              </option>
            ))}
          </select>

          {/* Search Input */}
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="px-3 py-1 rounded bg-white text-gray-900"
            placeholder="Search meal"
          />

          <button type="submit" className="bg-white text-red-500 px-4 rounded">
            Search
          </button>
        </form>
      </nav>
    </header>
  );
};

export default Header;