import { useState } from "react";

import { Heart, ShoppingCart, Star } from "lucide-react";

function DealCard({ product }) {
  const [isFavorite, setIsFavorite] = useState(false);

  const handleWishlist = () => {
    setIsFavorite(!isFavorite);
  };

  const handleAddToCart = () => {
    alert(`${product.name} added to cart!`);
  };

  return (
    <article className="deal-card">
      {/* Product Image Area */}
      <div className="deal-image-wrapper">
        {/* <span className="discount-badge">-{product.discount}%</span> */}
        {product.showDiscount && product.discount && (
          <span className="discount-badge">-{product.discount}%</span>
        )}

        <button
          className={`wishlist-btn ${isFavorite ? "active" : ""}`}
          onClick={handleWishlist}
          type="button"
          aria-label="Toggle wishlist"
        >
          <Heart size={19} fill={isFavorite ? "currentColor" : "none"} />
        </button>

        <img
          src={product.image}
          alt={product.name}
          className="deal-product-image"
        />
      </div>

      {/* Product Information */}
      <div className="deal-product-info">
        <h3 className="deal-product-name">{product.name}</h3>

        {/* Rating */}
        <div className="deal-rating">
          <div className="deal-stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} size={13} fill="#075bff" color="#075bff" />
            ))}
          </div>

          <span>({product.rating.toFixed(1)})</span>

          <span className="review-count">{product.reviews}</span>
        </div>

        {/* Price + Cart */}
        <div className="deal-bottom">
          <div className="deal-pricing">
            <strong className="deal-current-price">
              ${product.price.toFixed(2)}
            </strong>

            <del className="deal-old-price">${product.oldPrice.toFixed(2)}</del>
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
