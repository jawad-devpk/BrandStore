import HeroCarousel from "../components/Home/HeroCarousel";
import Benefits from "../components/Home/Benefits";

import "../components/Home/HomeSection.css";
import DealsSection from "../components/Deals/DealsSection";
import PromoBanners from "../components/PromoBanners/PromoBanners";

import ProductSection from "../components/ProductSections/ProductSection";
import CollectionsSection from "../components/Home/CollectionsSection";
import NewsletterSection from "../components/Home/NewsletterSection";

import { trendingProducts } from "../data/trendingProductsData";

import { recommendedProducts } from "../data/recommendedProductsData";

import "../components/ProductSections/styles/ProductSection.css";

function Home() {
  return (
    <main className="home-page-container">
      <div className="home-top-section">
        <HeroCarousel />
      </div>

      {/* Store Benefits */}
      <Benefits />

      <DealsSection />

      <PromoBanners />

      {/* Trending Products */}
      <ProductSection
        title="Trending Products"
        subtitle="Most Loved Products This Week"
        products={trendingProducts}
        icon="trending"
        link="/shop"
      />

      {/* Recommended Products */}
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
