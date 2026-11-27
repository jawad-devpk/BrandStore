import { Link } from "react-router-dom";
import { ArrowRight, TrendingUp, Star } from "lucide-react";

import DealCard from "../Deals/components/DealCard";

function ProductSection({ title, subtitle, products, icon, link = "/shop" }) {
  const SectionIcon = icon === "star" ? Star : TrendingUp;

  return (
    <section className="product-section">
      {/* Section Heading */}
      <div className="product-section-header">
        <div className="product-section-heading">
          <SectionIcon
            className={`product-section-icon icon-${icon}`}
            size={29}
          />

          <div>
            <h2>{title}</h2>
            <p>{subtitle}</p>
          </div>
        </div>

        <Link to={link} className="product-view-all">
          View All
          <ArrowRight size={16} />
        </Link>
      </div>

      {/* Reusing DealCard */}
      <div className="deals-grid">
        {products.map((product) => (
          <DealCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default ProductSection;
