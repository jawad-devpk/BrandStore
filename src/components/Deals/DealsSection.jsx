import { Link } from "react-router-dom";
import { Flame, ArrowRight } from "lucide-react";

import DealCard from "./components/DealCard";
import "./styles/DealsSection.css";

function DealsSection({ products = [] }) {
  return (
    <section className="deals-section">
      <div className="deals-header">
        <div className="deals-heading-left">
          <div className="deals-flame-icon">
            <Flame size={29} fill="#ff294b" />
          </div>

          <div>
            <h2>Today's Deals</h2>
            <p>Don't miss out on these amazing deals!</p>
          </div>
        </div>

        <Link to="/deals" className="deals-view-all">
          View All
          <ArrowRight size={17} />
        </Link>
      </div>

      <div className="deals-grid">
        {products.length > 0 ? (
          products.map((product) => (
            <DealCard key={product.id} product={product} />
          ))
        ) : (
          <p className="api-empty-message">No deals available right now.</p>
        )}
      </div>
    </section>
  );
}

export default DealsSection;
