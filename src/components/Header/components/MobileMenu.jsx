import { Menu, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useHeader } from "../../../context/HeaderContext";

function MobileMenu() {
  const { mobileMenuOpen, toggleMobileMenu } = useHeader();

  const closeMenu = () => {
    if (mobileMenuOpen) {
      toggleMobileMenu();
    }
  };

  return (
    <div className="mobile-menu-wrapper">
      <button
        className="mobile-menu-toggle"
        type="button"
        onClick={toggleMobileMenu}
        aria-label="Toggle navigation"
        aria-expanded={mobileMenuOpen}
      >
        {mobileMenuOpen ? <X size={23} /> : <Menu size={23} />}
      </button>

      {mobileMenuOpen && (
        <div className="mobile-menu">
          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/shop" onClick={closeMenu}>
            Shop
          </NavLink>

          <NavLink to="/deals" onClick={closeMenu}>
            Deals
          </NavLink>

          <NavLink to="/about" onClick={closeMenu}>
            About
          </NavLink>

          <NavLink to="/contact" onClick={closeMenu}>
            Contact
          </NavLink>
        </div>
      )}
    </div>
  );
}

export default MobileMenu;
