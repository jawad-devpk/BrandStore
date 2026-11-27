import { Link } from "react-router-dom";
import { Globe, Camera, UsersRound, MailCheck } from "lucide-react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              Brand<span>Store</span>
            </Link>

            <p>
              Discover quality products, explore the latest trends, and enjoy a
              better shopping experience with BrandStore.
            </p>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <Link to="/">Home</Link>
            <Link to="/shop">Shop</Link>
            <Link to="/deals">Deals</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div className="footer-links">
            <h3>Information</h3>
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact Us</Link>
          </div>

          <div className="footer-contact">
            <h3>Stay Connected</h3>
            <p>Explore our store and discover something you love.</p>
            <Link to="/shop" className="footer-shop-link">
              Explore Products
            </Link>
            <div className="footer-social" aria-label="Social media">
              <a href="mailto:hello@brandstore.example" aria-label="Email BrandStore">
                <MailCheck size={17} />
              </a>
              <a href="https://www.facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
                <Globe size={17} />
              </a>
              <a href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
                <Camera size={17} />
              </a>
              <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <UsersRound size={17} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} BrandStore. All rights reserved.</p>

          <p>Designed for a better shopping experience.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
