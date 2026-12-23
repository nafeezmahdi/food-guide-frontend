import { useContext } from "react";
import { NavLink } from "react-router-dom";
import { AuthContext } from "../context/auth-context";

export default function Navbar() {
  const auth = useContext(AuthContext);

  return (
<header className="navbar">
      <NavLink to="/" className="brand">
        FoodGuide
      </NavLink>
      <nav className="nav-links">
        <NavLink to="/">Discover</NavLink>
        {auth.isLoggedIn && auth.role === "owner" && (
        <NavLink to="/restaurants/new">Add Restaurant</NavLink>
        )}

        {!auth.isLoggedIn ?
          (<NavLink to="/auth">Login / Signup</NavLink>) :
          (<button className="btn-outline" onClick={auth.logout}>
            Logout ({auth.name})
          </button>
        )}
        
      </nav>
    </header>
  )
}
