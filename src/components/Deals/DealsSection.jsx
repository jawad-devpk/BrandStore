import { Flame, ArrowRight } from "lucide-react";

import DealCard from "./components/DealCard";

import { dealsProducts } from "../../data/dealsData";

import "./styles/DealsSection.css";

import { Link } from "react-router-dom";

function DealsSection() {
  return (
    <section className="deals-section">
      {/* Section Heading */}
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

        {/* <button
          className="deals-view-all"
          type="button"
          onClick={() => window.location.assign("/deals")}
        >
          View All
          <ArrowRight size={17} />
        </button> */}
        <Link to="/deals" className="deals-view-all">
          View All
          <ArrowRight size={17} />
        </Link>
      </div>

      {/* Product Cards */}
      <div className="deals-grid">
        {dealsProducts.map((product) => (
          <DealCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default DealsSection;
