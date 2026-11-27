import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Headset, Heart } from "lucide-react";
import "./Pages.css";

function Contact() {
  const [submittedLocally, setSubmittedLocally] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmittedLocally(true);
  };

  return (
    <main className="inner-page contact-page">
      <section className="contact-hero">
        <span className="page-eyebrow">WE'RE HERE TO HELP</span>
        <h1>
          Let's Talk <span>With Us.</span>
        </h1>
        <p>Have a question or need assistance? We'd love to hear from you.</p>
      </section>

      <section className="contact-layout">
        <div className="contact-info">
          <span className="page-eyebrow">GET IN TOUCH</span>
          <h2>We'd Love to Hear From You</h2>
          <p>
            Whether you have a question about our products or need shopping
            assistance, we're here to help.
          </p>

          <div className="contact-info-card">
            <span className="contact-icon"><Mail size={21} /></span>
            <div>
              <h3>Email Us</h3>
              <p>Send us your questions anytime.</p>
            </div>
          </div>

          <div className="contact-info-card">
            <span className="contact-icon"><Headset size={21} /></span>
            <div>
              <h3>Customer Support</h3>
              <p>We're happy to help with your shopping queries.</p>
            </div>
          </div>

          <div className="contact-info-card">
            <span className="contact-icon"><Heart size={21} /></span>
            <div>
              <h3>Customer First</h3>
              <p>Your experience matters to us.</p>
            </div>
          </div>

          <div className="contact-side-note">
            <strong>Need something special?</strong>
            <p>Explore our latest products and offers.</p>
            <Link to="/shop">Visit BrandStore →</Link>
          </div>
        </div>

        <div className="contact-form-card">
          <h2>Send Us a Message</h2>
          <p>Fill in the details below.</p>

          <form
            className="contact-form"
            onSubmit={handleSubmit}
          >
            <div className="form-row">
              <label>
                Your Name
                <input type="text" placeholder="Enter your name" required />
              </label>

              <label>
                Email Address
                <input type="email" placeholder="Enter your email" required />
              </label>
            </div>

            <label>
              Subject
              <input type="text" placeholder="How can we help?" required />
            </label>

            <label>
              Your Message
              <textarea
                rows="5"
                placeholder="Write your message here..."
                required
              ></textarea>
            </label>

            <button type="submit" className="primary-btn">
              Send Message →
            </button>

            <small className="form-note">
              This form validates locally. No message is sent because no
              email or backend service is connected.
            </small>
            {submittedLocally && (
              <p className="form-status" role="status">
                Form validated. Connect an email or backend service to deliver
                your message.
              </p>
            )}
          </form>
        </div>
      </section>
    </main>
  );
}

export default Contact;
