import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
<header className="navbar">
      <NavLink to="/" className="brand">
        FoodGuide
      </NavLink>
      <nav className="nav-links">
        <NavLink to="/">Discover</NavLink>
        <NavLink to="/restaurants/new">Add Restaurant</NavLink>
        <NavLink to="/auth">Login / Signup</NavLink>
      </nav>
    </header>
  )
}
