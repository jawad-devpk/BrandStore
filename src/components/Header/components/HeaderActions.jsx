import { Heart, ShoppingCart, UserRound } from "lucide-react";
import { useHeader } from "../../../context/HeaderContext";
import "../styles/HeaderActions.css";

function HeaderActions() {
  const { cartCount, wishlistCount } = useHeader();

  return (
    <div className="header-actions">
      {/* Wishlist */}
      <button className="header-action" type="button">
        <span className="action-icon">
          <Heart size={22} />
          <span className="action-badge">{wishlistCount}</span>
        </span>

        <span className="action-label">Wishlist</span>
      </button>

      {/* Cart */}
      <button className="header-action" type="button">
        <span className="action-icon">
          <ShoppingCart size={22} />
          <span className="action-badge">{cartCount}</span>
        </span>

        <span className="action-label">Cart</span>
      </button>

      {/* Account */}
      <button className="header-action" type="button">
        <span className="action-icon">
          <UserRound size={22} />
        </span>

        <span className="action-label">Account</span>
      </button>
    </div>
  );
}

export default HeaderActions;
