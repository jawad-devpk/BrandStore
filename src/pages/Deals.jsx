import { Link } from "react-router-dom";

import DealsSection from "../components/Deals/DealsSection";
import PromoBanners from "../components/PromoBanners/PromoBanners";
import useProducts from "../hooks/useProducts";

import "./Pages.css";

function Deals() {
  const { products, loading, error } = useProducts();

  const dealProducts = products.filter(
    (product) => product.collection === "deals",
  );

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

      {loading && <p className="api-status">Loading deals...</p>}

      {error && (
        <p className="api-error" role="alert">
          {error}
        </p>
      )}

      <DealsSection products={dealProducts} />

      <PromoBanners />
    </main>
  );
}

export default Deals;
