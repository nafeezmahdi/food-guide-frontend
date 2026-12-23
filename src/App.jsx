import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./hooks/auth-hook";
import { AuthContext } from "./context/auth-context";
import Navbar from "./components/Navbar";
import RestaurantsPage from "./pages/RestaurantsPage";
import RestaurantDetailPage from "./pages/RestaurantDetailPage";
import NewRestaurantPage from "./pages/NewRestaurantPage";
import Auth from "./pages/Auth";

export default function App() {
  const { token, userId, role, name, login, logout } = useAuth;

  return (
    <AuthContext.Provider
      value={{ isLoggedIn: !!token, token, userId, role, name, login, logout }}
    >
      <BrowserRouter>
        <Navbar />
        <main className="container">
          <Routes>
            <Route path="/" element={<RestaurantsPage />} />
            <Route path="/restaurants/:rid" element={<RestaurantDetailPage />} />
            {token && role === "owner" && (
              <Route path="/restaurants/new" element={<NewRestaurantPage />} />
            )}
            {!token && <Route path="/auth" element={<Auth />} />}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </BrowserRouter>
    </AuthContext.Provider>
  );
}