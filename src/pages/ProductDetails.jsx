import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Minus,
  Plus,
  ShoppingBag,
  Truck,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";

import { getProductById } from "../services/productsApi";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedImage, setSelectedImage] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadProduct() {
      setLoading(true);
      setError("");
      setProduct(null);

      try {
        const data = await getProductById(id, controller.signal);
        setProduct(data);
        setSelectedImage(data.mainImage || "");
        setSelectedSize("");
        setSelectedColor("");
        setQuantity(1);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Unable to load product.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadProduct();
    return () => controller.abort();
  }, [id]);

  if (loading) {
    return <main className="pdp-message">Loading product details...</main>;
  }

  if (error || !product) {
    return (
      <main className="pdp-message">
        <h2>Product not found</h2>
        <p>{error}</p>
        <Link to="/shop">Return to Shop</Link>
      </main>
    );
  }

  const sizes = Array.isArray(product.sizes) ? product.sizes : [];
  const colors = Array.isArray(product.colors) ? product.colors : [];
  const gallery = Array.isArray(product.galleryImages)
    ? product.galleryImages.filter(Boolean)
    : [];

  const images = [...new Set([product.mainImage, ...gallery].filter(Boolean))];

  const price = Number(product.price);
  const comparePrice = Number(product.comparePrice);
  const stock = Math.max(0, Number(product.stockQuantity) || 0);

  const hasDiscount =
    Number.isFinite(price) &&
    Number.isFinite(comparePrice) &&
    comparePrice > price;

  const discount = hasDiscount
    ? Math.round(((comparePrice - price) / comparePrice) * 100)
    : 0;

  const formatPrice = (value) =>
    `PKR ${Number(value).toLocaleString("en-PK", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const handleAddToBag = () => {
    if (stock <= 0) return;

    if (sizes.length && !selectedSize) {
      setMessage("Please select a size.");
      return;
    }

    if (colors.length && !selectedColor) {
      setMessage("Please select a color.");
      return;
    }

    // Actual shared cart integration will be connected separately.
    setMessage("Product selected. Cart integration is the next step.");
  };

  const handleBuyNow = () => {
    if (stock <= 0) return;

    if (sizes.length && !selectedSize) {
      setMessage("Please select a size.");
      return;
    }

    if (colors.length && !selectedColor) {
      setMessage("Please select a color.");
      return;
    }

    setMessage("Checkout functionality will be connected next.");
  };

  return (
    <main className="pdp-page">
      <div className="pdp-container">
        <Link to="/shop" className="pdp-breadcrumb">
          <ArrowLeft size={17} /> Continue Shopping
        </Link>

        <div className="pdp-layout">
          {/* LEFT: Product Gallery and Tabs */}
          <section className="pdp-left">
            <div className="pdp-gallery">
              <div className="pdp-main-image">
                {selectedImage ? (
                  <img
                    src={selectedImage}
                    alt={product.name}
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />
                ) : (
                  <div className="pdp-image-fallback">
                    Product image will be available soon
                  </div>
                )}

                {hasDiscount && (
                  <span className="pdp-discount">{discount}% OFF</span>
                )}
              </div>

              {images.length > 1 && (
                <div className="pdp-thumbnails">
                  {images.map((image, index) => (
                    <button
                      type="button"
                      key={image}
                      className={selectedImage === image ? "active" : ""}
                      onClick={() => setSelectedImage(image)}
                    >
                      <img src={image} alt={`${product.name} ${index + 1}`} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="pdp-tabs">
              <div className="pdp-tab-buttons">
                {[
                  ["description", "Description"],
                  ["details", "Product Details"],
                  ["shipping", "Shipping & Returns"],
                ].map(([key, label]) => (
                  <button
                    type="button"
                    key={key}
                    className={activeTab === key ? "active" : ""}
                    onClick={() => setActiveTab(key)}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="pdp-tab-content">
                {activeTab === "description" && (
                  <>
                    <h3>Product Description</h3>
                    <p>
                      {product.description ||
                        "Product description is not available yet."}
                    </p>
                  </>
                )}

                {activeTab === "details" && (
                  <>
                    <h3>Product Information</h3>
                    {[
                      ["SKU", product.sku],
                      ["Slug", product.slug],
                      ["Category", product.category],
                      ["Brand", product.brand],
                      ["Status", product.status],
                      ["Stock Quantity", product.stockQuantity],
                      ["Featured", product.isFeatured ? "Yes" : "No"],
                    ].map(([label, value]) => (
                      <div className="pdp-detail-row" key={label}>
                        <span>{label}</span>
                        <strong>{value ?? "Not provided"}</strong>
                      </div>
                    ))}
                  </>
                )}

                {activeTab === "shipping" && (
                  <>
                    <h3>Shipping & Returns</h3>
                    <div className="pdp-policy-item">
                      <Truck size={21} />
                      <div>
                        <strong>Shipping Information</strong>
                        <p>
                          {product.shippingInfo ||
                            "Shipping information will be added by the store."}
                        </p>
                      </div>
                    </div>
                    <div className="pdp-policy-item">
                      <RotateCcw size={21} />
                      <div>
                        <strong>Returns Policy</strong>
                        <p>
                          {product.returnPolicy ||
                            "Return information will be added by the store."}
                        </p>
                      </div>
                    </div>
                    <div className="pdp-policy-item">
                      <ShieldCheck size={21} />
                      <div>
                        <strong>Product Information</strong>
                        <p>Product details are provided by BrandStore.</p>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </section>

          {/* RIGHT: Product Information */}
          <section className="pdp-info">
            <div className="pdp-meta">
              {product.category && <span>{product.category}</span>}
              {product.brand && <span>{product.brand}</span>}
              {product.isFeatured && <span>Featured</span>}
            </div>

            <h1>{product.name || "Untitled Product"}</h1>

            <p className="pdp-sku">SKU: {product.sku || "Not provided"}</p>

            <div className="pdp-price">
              <strong>{formatPrice(price)}</strong>
              {hasDiscount && (
                <>
                  <del>{formatPrice(comparePrice)}</del>
                  <span>{discount}% OFF</span>
                </>
              )}
            </div>

            <div
              className={`pdp-stock ${stock > 0 ? "available" : "unavailable"}`}
            >
              <span />
              {stock > 0 ? `${stock} In Stock` : "Out of Stock"}
            </div>

            <p className="pdp-short-description">
              {product.description || "Product description is not available."}
            </p>

            {sizes.length > 0 && (
              <div className="pdp-option">
                <h3>
                  Select Size <span>*</span>
                </h3>
                <div className="pdp-size-list">
                  {sizes.map((item, index) => {
                    const size = typeof item === "string" ? item : item.size;
                    const sizeStock =
                      typeof item === "string"
                        ? stock
                        : Number(item.stock) || 0;

                    return (
                      <button
                        type="button"
                        key={`${size}-${index}`}
                        disabled={sizeStock <= 0}
                        className={selectedSize === size ? "selected" : ""}
                        onClick={() => {
                          setSelectedSize(size);
                          setMessage("");
                        }}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
                {selectedSize && (
                  <p className="pdp-selected">Selected: {selectedSize}</p>
                )}
              </div>
            )}

            {colors.length > 0 && (
              <div className="pdp-option">
                <h3>
                  Select Color <span>*</span>
                </h3>
                <div className="pdp-color-list">
                  {colors.map((item, index) => {
                    const name = typeof item === "string" ? item : item.name;
                    const code =
                      typeof item === "string" ? item : item.code || "#cccccc";

                    return (
                      <button
                        type="button"
                        key={`${name}-${index}`}
                        className={selectedColor === name ? "selected" : ""}
                        style={{ backgroundColor: code }}
                        title={name}
                        aria-label={name}
                        onClick={() => {
                          setSelectedColor(name);
                          setMessage("");
                        }}
                      />
                    );
                  })}
                </div>
                {selectedColor && (
                  <p className="pdp-selected">Selected: {selectedColor}</p>
                )}
              </div>
            )}

            <div className="pdp-option">
              <h3>Quantity</h3>
              <div className="pdp-quantity">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                >
                  <Minus size={16} />
                </button>
                <span>{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(stock, q + 1))}
                  disabled={quantity >= stock || stock <= 0}
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            <div className="pdp-actions">
              <button
                type="button"
                className="pdp-add-button"
                onClick={handleAddToBag}
                disabled={stock <= 0}
              >
                <ShoppingBag size={19} />
                Add to Bag
              </button>

              <button
                type="button"
                className="pdp-buy-button"
                onClick={handleBuyNow}
                disabled={stock <= 0}
              >
                Buy It Now
              </button>
            </div>

            {message && (
              <p className="pdp-feedback" role="status">
                {message}
              </p>
            )}

            <div className="pdp-quick-details">
              <div>
                <span>Category</span>
                <strong>{product.category || "—"}</strong>
              </div>
              <div>
                <span>Brand</span>
                <strong>{product.brand || "—"}</strong>
              </div>
              <div>
                <span>Status</span>
                <strong>{product.status || "—"}</strong>
              </div>
              <div>
                <span>SEO Title</span>
                <strong>{product.seoTitle || "—"}</strong>
              </div>
              <div>
                <span>SEO Description</span>
                <strong>{product.seoDescription || "—"}</strong>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;
