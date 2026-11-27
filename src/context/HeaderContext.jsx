
import { createContext, useContext, useState } from "react";

// 1. Context create karna
const HeaderContext = createContext();

// 2. Provider create karna
export function HeaderProvider({ children }) {

  const [cartCount, setCartCount] = useState(1);
  const [wishlistCount, setWishlistCount] = useState(2);

  const [searchQuery, setSearchQuery] = useState("");

  const [location, setLocation] = useState("Islamabad, PK");

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Cart mein product add karna
  const addToCart = () => {
    setCartCount((prev) => prev + 1);
  };

  // Wishlist mein product add karna
  const addToWishlist = () => {
    setWishlistCount((prev) => prev + 1);
  };

  // Mobile menu toggle
  const toggleMobileMenu = () => {
    setMobileMenuOpen((prev) => !prev);
  };

  // Shared data
  const value = {
    cartCount,
    wishlistCount,
    searchQuery,
    setSearchQuery,
    location,
    setLocation,
    mobileMenuOpen,
    toggleMobileMenu,
    addToCart,
    addToWishlist,
  };

  return (
    <HeaderContext.Provider value={value}>
      {children}
    </HeaderContext.Provider>
  );
}

// 3. Custom hook
export function useHeader() {
  return useContext(HeaderContext);
}
