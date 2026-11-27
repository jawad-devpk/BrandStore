import { ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import "../styles/Logo.css";

function Logo() {
  return (
    <Link to="/" className="brand-logo">
      <span className="brand-icon">
        <ShoppingBag size={23} strokeWidth={2.5} />
      </span>

      <span className="brand-name">
        Brand<span>Store</span>
      </span>
    </Link>
  );
}

export default Logo;
