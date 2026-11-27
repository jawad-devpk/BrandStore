import { Swiper, SwiperSlide } from "swiper/react";
import { Link } from "react-router-dom";

import { Navigation, Pagination, Autoplay, EffectFade } from "swiper/modules";

import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

// import heroImage from "../../assets/images/banner-1.png";
import electronicsImage from "../../assets/images/electronics.png";
import fashionImage from "../../assets/images/fashion.png";
import homeImage from "../../assets/images/home.png";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

import "./HomeSection.css";

function HeroCarousel() {
  //   const slides = [
  //     {
  //       tag: "New Trending",
  //       title: "Electronic Items",
  //       description: "Smart Choices. Better Life.",
  //       discount: "50%",
  //       button: "Shop Now",
  //     },
  //     {
  //       tag: "Special Collection",
  //       title: "Latest Gadgets",
  //       description: "Upgrade Your Lifestyle Today.",
  //       discount: "40%",
  //       button: "Explore Now",
  //     },
  //     {
  //       tag: "Limited Offers",
  //       title: "Smart Accessories",
  //       description: "Technology Meets Style.",
  //       discount: "30%",
  //       button: "Discover More",
  //     },
  //   ];

  const slides = [
    {
      tag: "New Trending",
      title: "Electronic Items",
      description: "Smart Choices. Better Life.",
      discount: "50%",
      button: "Shop Now",
      image: electronicsImage,
    },
    {
      tag: "Fashion Collection",
      title: "Latest Fashion",
      description: "Discover Your Own Style.",
      discount: "40%",
      button: "Explore Now",
      image: fashionImage,
    },
    {
      tag: "Home Collection",
      title: "Home & Living",
      description: "Make Your Home Beautiful.",
      discount: "30%",
      button: "Discover More",
      image: homeImage,
    },
  ];

  return (
    <section className="hero-carousel-wrapper">
      <Swiper
        modules={[Navigation, Pagination, Autoplay, EffectFade]}
        effect="fade"
        loop={true}
        speed={800}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        navigation={{
          prevEl: ".hero-prev",
          nextEl: ".hero-next",
        }}
        pagination={{
          clickable: true,
          el: ".hero-pagination",
        }}
        className="hero-swiper"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className={`hero-slide hero-slide-${index + 1}`}>
              <div className="hero-content">
                <span className="hero-tag">{slide.tag}</span>

                <h1>{slide.title}</h1>

                <p>{slide.description}</p>

                <Link to="/shop" className="hero-button">
                  {slide.button}
                  <ArrowRight size={17} />
                </Link>
              </div>

              <div className="hero-image-wrapper">
                <img
                  //   src={heroImage}
                  src={slide.image}
                  alt={slide.title}
                  className="hero-product-image "
                />
              </div>

              <div className="hero-discount">
                <span>Up to</span>

                <strong>{slide.discount}</strong>

                <span>OFF</span>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Previous Button */}
      <button className="hero-prev" type="button" aria-label="Previous slide">
        <ChevronLeft size={21} />
      </button>

      {/* Next Button */}
      <button className="hero-next" type="button" aria-label="Next slide">
        <ChevronRight size={21} />
      </button>

      {/* Pagination */}
      <div className="hero-pagination"></div>
    </section>
  );
}

export default HeroCarousel;
