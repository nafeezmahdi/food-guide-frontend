import { BrowserRouter, Routes, Route } from "react-router-dom";
import RestaurantsPage from "./pages/RestaurantsPage";
import Navbar from "./components/Navbar";
import NewRestaurantPage from "./pages/NewRestaurantPage";
import Auth from "./pages/Auth";
import RestaurantDetailPage from "./pages/RestaurantDetailPage";


export default function App() {

  return (
    <BrowserRouter>
      <Navbar />
        <main className="container">
          <Routes>
          <Route path="/" element={<RestaurantsPage />} />
          <Route path="/restaurants/:rid" element={<RestaurantDetailPage
          
          />} />
          <Route path="/restaurants/new" element={<NewRestaurantPage />} />
          <Route path="/auth" element={<Auth />} />
          </Routes>
        </main>
      </BrowserRouter>
  );
}