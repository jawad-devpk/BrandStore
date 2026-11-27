import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import fashionImage from "../../assets/images/banners/fashion.png";
import homeImage from "../../assets/images/banners/home-living.png";
import electronicsImage from "../../assets/images/electronics.png";
import "./CollectionsSection.css";

const collections = [
  {
    title: "Fashion & Style",
    description: "Find fresh everyday looks and accessories that feel like you.",
    image: fashionImage,
    imageAlt: "Fashion collection",
    theme: "fashion",
  },
  {
    title: "Home & Living",
    description: "Thoughtful details and useful finds to make your space yours.",
    image: homeImage,
    imageAlt: "Home and living collection",
    theme: "home",
  },
  {
    title: "Electronics & Accessories",
    description: "Explore handy technology and accessories for life on the go.",
    image: electronicsImage,
    imageAlt: "Electronics and accessories collection",
    theme: "electronics",
  },
];

function CollectionsSection() {
  return (
    <section className="collections-section" aria-labelledby="collections-heading">
      <header className="collections-heading">
        <span className="collections-eyebrow">CURATED FOR YOUR EVERYDAY</span>
        <h2 id="collections-heading">Explore Our Collections</h2>
        <p>Find the perfect picks for every part of your lifestyle.</p>
      </header>

      <div className="collections-grid">
        {collections.map((collection, index) => (
          <article
            className={`collection-card collection-card-${collection.theme}`}
            key={collection.title}
            style={{ "--collection-index": index }}
          >
            <Link
              to="/shop"
              className="collection-image-link"
              aria-label={`Explore ${collection.title}`}
            >
              <img src={collection.image} alt={collection.imageAlt} />
            </Link>
            <div className="collection-card-content">
              <span className="collection-index">0{index + 1}</span>
              <h3>{collection.title}</h3>
              <p>{collection.description}</p>
              <Link to="/shop" className="collection-link">
                Explore Collection <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default CollectionsSection;
