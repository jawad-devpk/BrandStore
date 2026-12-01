import HeroCarousel from "../components/Home/HeroCarousel";
import Benefits from "../components/Home/Benefits";

import "../components/Home/HomeSection.css";
import DealsSection from "../components/Deals/DealsSection";
import PromoBanners from "../components/PromoBanners/PromoBanners";

import ProductSection from "../components/ProductSections/ProductSection";
import CollectionsSection from "../components/Home/CollectionsSection";
import NewsletterSection from "../components/Home/NewsletterSection";

import "../components/ProductSections/styles/ProductSection.css";

import useProducts from "../hooks/useProducts";

function Home() {
  const { products, loading, error } = useProducts();

  const trendingProducts = products.filter(
    (product) => product.collection === "trending",
  );

  const recommendedProducts = products.filter(
    (product) => product.collection === "recommended",
  );

  const dealProducts = products.filter(
    (product) => product.collection === "deals",
  );

  return (
    <main className="home-page-container">
      <div className="home-top-section">
        <HeroCarousel />
      </div>

      <Benefits />

      {loading && <p className="api-status">Loading products...</p>}

      {error && (
        <p className="api-error" role="alert">
          {error}
        </p>
      )}

      <DealsSection products={dealProducts} />

      <PromoBanners />

      <ProductSection
        title="Trending Products"
        subtitle="Most Loved Products This Week"
        products={trendingProducts}
        icon="trending"
        link="/shop"
      />

      <ProductSection
        title="Recommended For You"
        subtitle="Handpicked just for you"
        products={recommendedProducts}
        icon="star"
        link="/shop"
      />

      <CollectionsSection />

      <NewsletterSection />
    </main>
  );
}

export default Home;
