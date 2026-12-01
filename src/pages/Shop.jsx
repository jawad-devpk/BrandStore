import { Link } from "react-router-dom";

import ProductSection from "../components/ProductSections/ProductSection";
import useProducts from "../hooks/useProducts";

import "./Pages.css";

function Shop() {
  const { products, loading, error } = useProducts();

  const trendingProducts = products.filter(
    (product) => product.collection === "trending",
  );

  const recommendedProducts = products.filter(
    (product) => product.collection === "recommended",
  );

  return (
    <main className="inner-page shop-page">
      <section className="page-hero shop-hero">
        <div className="page-hero-content">
          <span className="page-eyebrow">DISCOVER OUR COLLECTION</span>

          <h1>
            Find Products You'll <span>Love.</span>
          </h1>

          <p>
            Explore our collection of trending products and handpicked
            favourites, all in one place.
          </p>

          <Link to="/deals" className="primary-btn">
            Explore Latest Deals
          </Link>
        </div>

        <div className="shop-hero-art">
          <div className="shop-art-circle">
            <span>BRAND</span>
            <strong>STORE</strong>
            <small>YOUR STYLE. YOUR CHOICE.</small>
          </div>

          <div className="shop-art-tag">NEW COLLECTION</div>
        </div>
      </section>

      <section className="shop-categories">
        <div>
          <span className="page-eyebrow">SHOP WITH EASE</span>
          <h2>Explore Our Store</h2>
          <p>Discover products picked for your everyday needs.</p>
        </div>

        <Link to="/deals" className="text-link">
          View Special Offers →
        </Link>
      </section>

      {loading && <p className="api-status">Loading products...</p>}

      {error && (
        <p className="api-error" role="alert">
          {error}
        </p>
      )}

      <ProductSection
        title="Trending Products"
        subtitle="Popular picks loved by our customers"
        products={trendingProducts}
        icon="trending"
        link="/deals"
      />

      <ProductSection
        title="Recommended For You"
        subtitle="More products worth discovering"
        products={recommendedProducts}
        icon="star"
        link="/deals"
      />
    </main>
  );
}

export default Shop;
