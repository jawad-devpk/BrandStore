import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

function PromoBanner({ banner }) {
  return (
    <article className={`promo-banner promo-${banner.theme}`}>
      {/* Banner Content */}
      <div className="promo-content">
        <h2>{banner.title}</h2>

        <p>{banner.subtitle}</p>

        <Link to={banner.link} className="promo-button">
          {banner.buttonText}
          <ArrowRight size={15} />
        </Link>
      </div>

      {/* Banner Image */}
      <div className="promo-image-wrapper">
        <img src={banner.image} alt={banner.title} className="promo-image" />
      </div>
    </article>
  );
}

export default PromoBanner;
