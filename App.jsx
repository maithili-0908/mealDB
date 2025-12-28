import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./Components/Header";
import Home from "./Pages/Home";
import SearchResult from "./Pages/SearchResult";
import CategoryMeals from "./Pages/CategoryMeals";
import MealDetails from "./Pages/MealDetails";
import Favourite from "./Pages/Favourite";
import { FavouritesProvider } from "./Context/FavouritesContext";
import { Footer } from "./Components/Footer";

const App = () => {
  return (
    <BrowserRouter>
      <FavouritesProvider>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/category/:category" element={<CategoryMeals />} />
          <Route path="/meal/:id" element={<MealDetails />} />
          <Route path="/favourites" element={<Favourite />} />
          <Route path="/search" element={<SearchResult />} />
          <Route path="*" element={<h1 className="text-center mt-20">404</h1>} />
        </Routes>
      </FavouritesProvider>
      < Footer /> 
    </BrowserRouter>
  );
};

export default App;
