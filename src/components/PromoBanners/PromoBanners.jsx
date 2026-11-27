import PromoBanner from "./components/PromoBanner";

import { promoBanners } from "../../data/promoBannersData";

import "./styles/PromoBanners.css";

function PromoBanners() {
  return (
    <section className="promo-banners-section">
      <div className="promo-banners-grid">
        {promoBanners.map((banner) => (
          <PromoBanner key={banner.id} banner={banner} />
        ))}
      </div>
    </section>
  );
}

export default PromoBanners;
