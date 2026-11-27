import { NavLink } from "react-router-dom";
import Location from "./Location";
import "../styles/Navigation.css";

function Navigation() {
  return (
    <nav className="main-navigation">
      <div className="navigation-links">
        <NavLink to="/" end>
          Home
        </NavLink>

        <NavLink to="/shop">Shop</NavLink>

        <NavLink to="/deals">Deals</NavLink>

        <NavLink to="/about">About</NavLink>

        <NavLink to="/contact">Contact</NavLink>
      </div>

      <div className="navigation-location">
        <Location />
      </div>
    </nav>
  );
}

export default Navigation;
