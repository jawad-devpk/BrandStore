import { Link } from "react-router-dom";
import { BadgeCheck, HeartHandshake, Compass, Target, ShieldCheck, Sparkles } from "lucide-react";
import "./Pages.css";

function About() {
  return (
    <main className="inner-page about-page">
      <section className="about-hero">
        <span className="page-eyebrow">GET TO KNOW US</span>
        <h1>
          Shopping Made <span>Simple.</span>
        </h1>
        <p>
          Welcome to BrandStore — a place where discovering great products and
          enjoying a smooth shopping experience come together.
        </p>
      </section>

      <section className="about-story">
        <div className="about-story-content">
          <span className="page-eyebrow">OUR STORY</span>
          <h2>
            A Better Way to <span>Shop.</span>
          </h2>
          <p>
            At BrandStore, we believe shopping should be simple, enjoyable and
            inspiring. Our goal is to bring together products you'll love in one
            convenient place.
          </p>
          <p>
            From trending finds to everyday essentials, we want to make
            discovering your next favourite product easier.
          </p>
          <Link to="/shop" className="primary-btn">
            Explore Our Store
          </Link>
        </div>

        <div className="about-story-visual">
          <div className="about-visual-card">
            <span>WELCOME TO</span>
            <strong>
              Brand<span>Store</span>
            </strong>
            <small>DISCOVER MORE. SHOP BETTER.</small>
          </div>
          <div className="about-blue-shape"></div>
        </div>
      </section>

      <section className="about-values">
        <div className="section-heading">
          <span className="page-eyebrow">WHAT MATTERS TO US</span>
          <h2>Our Core Values</h2>
          <p>The ideas behind the BrandStore experience.</p>
        </div>

        <div className="value-grid">
          <article className="value-card">
            <span className="value-number">01</span>
            <h3>Quality First</h3>
            <p>We aim to make discovering quality products easier.</p>
          </article>

          <article className="value-card">
            <span className="value-number">02</span>
            <h3>Customer Focus</h3>
            <p>Your shopping experience is at the heart of what we do.</p>
          </article>

          <article className="value-card">
            <span className="value-number">03</span>
            <h3>Everyday Value</h3>
            <p>We want great finds and useful offers to be easy to discover.</p>
          </article>
        </div>
      </section>

      <section className="about-purpose">
        <article className="purpose-card">
          <span className="purpose-icon"><Compass size={24} /></span>
          <div>
            <span className="page-eyebrow">OUR MISSION</span>
            <h2>Make great shopping <span>feel effortless.</span></h2>
            <p>Bring useful, stylish and desirable products together in one clear and enjoyable experience.</p>
          </div>
        </article>

        <article className="purpose-card">
          <span className="purpose-icon"><Target size={24} /></span>
          <div>
            <span className="page-eyebrow">OUR VISION</span>
            <h2>Create a store people <span>love to discover.</span></h2>
            <p>Build a trusted destination where modern design, convenient browsing and everyday value meet.</p>
          </div>
        </article>
      </section>

      <section className="why-brandstore">
        <div className="section-heading">
          <span className="page-eyebrow">WHY BRANDSTORE</span>
          <h2>Designed Around You</h2>
        </div>
        <div className="why-grid">
          <article><BadgeCheck size={28} /><h3>Clear Selection</h3><p>Easy-to-browse collections for everyday needs and new discoveries.</p></article>
          <article><HeartHandshake size={28} /><h3>Customer Care</h3><p>A shopping experience shaped around helpfulness and simplicity.</p></article>
          <article><ShieldCheck size={28} /><h3>Thoughtful Service</h3><p>Focused on practical details that make shopping feel reassuring.</p></article>
          <article><Sparkles size={28} /><h3>Modern Finds</h3><p>Fresh products and timely offers presented in a polished destination.</p></article>
        </div>
      </section>

      <section className="about-cta">
        <h2>Ready to Discover Something New?</h2>
        <p>Explore the BrandStore collection today.</p>
        <Link to="/shop" className="primary-btn">
          Start Shopping
        </Link>
      </section>
    </main>
  );
}

export default About;
