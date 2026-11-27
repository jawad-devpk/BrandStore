import Logo from "./components/Logo";
import SearchBar from "./components/SearchBar";
import HeaderActions from "./components/HeaderActions";
import Navigation from "./components/Navigation";
import MobileMenu from "./components/MobileMenu";

import "./Header.css";

function Header() {
  return (
    <header className="site-header">
      <div className="header-container">
        {/* Top Header */}
        <div className="header-top">
          <MobileMenu />

          <Logo />

          {/* Desktop Search */}
          <div className="header-search">
            <SearchBar />
          </div>

          <HeaderActions />
        </div>

        {/* Mobile Search */}
        <div className="header-mobile-search">
          <SearchBar />
        </div>

        {/* Desktop Navigation */}
        <Navigation />
      </div>
    </header>
  );
}

export default Header;
