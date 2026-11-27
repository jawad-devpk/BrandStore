import { useState } from "react";
import { Mail, Send } from "lucide-react";
import "./NewsletterSection.css";

function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setFeedback(
      "Your email looks valid. Newsletter sign-up is a preview and has not been saved.",
    );
  };

  return (
    <section className="newsletter-section" aria-labelledby="newsletter-heading">
      <div className="newsletter-decoration newsletter-decoration-one" aria-hidden="true" />
      <div className="newsletter-decoration newsletter-decoration-two" aria-hidden="true" />
      <div className="newsletter-content">
        <span className="newsletter-icon" aria-hidden="true">
          <Mail size={23} />
        </span>
        <span className="newsletter-eyebrow">A LITTLE INSPIRATION, DELIVERED</span>
        <h2 id="newsletter-heading">Stay Connected with BrandStore</h2>
        <p>
          Get inspired, discover new arrivals, and stay updated with our latest
          collections and special offers.
        </p>
        <form className="newsletter-form" onSubmit={handleSubmit}>
          <label className="visually-hidden" htmlFor="newsletter-email">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            name="email"
            autoComplete="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setFeedback("");
            }}
            required
          />
          <button type="submit">
            Subscribe <Send size={16} aria-hidden="true" />
          </button>
        </form>
        <p className="newsletter-disclaimer">
          Newsletter sign-up is not connected to a mailing service yet.
        </p>
        {feedback && (
          <p className="newsletter-feedback" role="status">
            {feedback}
          </p>
        )}
      </div>
    </section>
  );
}

export default NewsletterSection;
