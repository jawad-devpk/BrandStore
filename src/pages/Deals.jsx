import { Link } from "react-router-dom";

import DealsSection from "../components/Deals/DealsSection";
import PromoBanners from "../components/PromoBanners/PromoBanners";

import "./Pages.css";

function Deals() {
  return (
    <main className="inner-page deals-page">
      <section className="deals-hero">
        <div>
          <span className="page-eyebrow">DON'T MISS OUT</span>
          <h1>
            Big Deals. <span>Better Prices.</span>
          </h1>
          <p>
            Discover exciting offers and find something special for less at
            BrandStore.
          </p>
          <Link to="/shop" className="primary-btn">
            Shop All Products
          </Link>
        </div>

        <div className="deals-offer">
          <span>BRANDSTORE SPECIAL</span>
          <strong>DEAL</strong>
          <small>GREAT FINDS. GREAT PRICES.</small>
        </div>
      </section>

      <DealsSection />

      <PromoBanners />
    </main>
  );
}

export default Deals;
