import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingCart, Star } from "lucide-react";

function DealCard({ product }) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [imageError, setImageError] = useState(false);

  const productUrl = `/product/${product.id}`;
  const image = product.mainImage;

  const price = Number(product.price);
  const comparePrice = Number(product.comparePrice);

  const hasDiscount =
    Number.isFinite(price) &&
    Number.isFinite(comparePrice) &&
    comparePrice > price;

  const discount = hasDiscount
    ? Math.round(((comparePrice - price) / comparePrice) * 100)
    : 0;

  const handleWishlist = () => {
    setIsFavorite((previous) => !previous);
  };

  const handleAddToCart = () => {
    alert(`${product.name} added to cart!`);
  };

  return (
    <article className="deal-card">
      {/* Product Image */}
      <div className="deal-image-wrapper">
        {hasDiscount && <span className="discount-badge">-{discount}%</span>}

        <button
          className={`wishlist-btn ${isFavorite ? "active" : ""}`}
          onClick={handleWishlist}
          type="button"
          aria-label="Toggle wishlist"
        >
          <Heart size={19} fill={isFavorite ? "currentColor" : "none"} />
        </button>

        <Link to={productUrl} className="deal-image-link">
          {image && !imageError ? (
            <img
              src={image}
              alt={product.name || "Product"}
              className="deal-product-image"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="deal-image-fallback">Image unavailable</div>
          )}
        </Link>
      </div>

      {/* Product Information */}
      <div className="deal-product-info">
        <h3 className="deal-product-name">
          <Link to={productUrl}>{product.name || "Untitled Product"}</Link>
        </h3>

        {/* Product Short Description */}
        <p className="deal-product-description">
          {product.description || "Description not available."}
        </p>

        {/* Rating */}
        {Number.isFinite(Number(product.rating)) &&
          product.rating !== null &&
          product.rating !== "" && (
            <div className="deal-rating">
              <div className="deal-stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={13} fill="#075bff" color="#075bff" />
                ))}
              </div>

              <span>({Number(product.rating).toFixed(1)})</span>

              {product.reviews != null && (
                <span className="review-count">{product.reviews}</span>
              )}
            </div>
          )}

        {/* Price and Cart */}
        <div className="deal-bottom">
          <div className="deal-pricing">
            <strong className="deal-current-price">
              {Number.isFinite(price)
                ? `Rs. ${price.toFixed(2)}`
                : "Price unavailable"}
            </strong>

            {hasDiscount && (
              <del className="deal-old-price">
                Rs. {comparePrice.toFixed(2)}
              </del>
            )}
          </div>

          <button
            className="deal-cart-btn"
            onClick={handleAddToCart}
            type="button"
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingCart size={17} />
          </button>
        </div>
      </div>
    </article>
  );
}

export default DealCard;
