export default function AboutSection() {
  return (
    <section
      style={{
        width: "100%",
        background: "#FFFFFF",
        padding: "0",
      }}
    >
      <div className="about-container">
        {/* Left Content */}
        <div className="about-content">
          <div className="about-top">
            <h2 className="about-heading">
              From a studio in London to a global brand with over 400 outlets
            </h2>

            <p className="about-text">
              When we started Decors, the idea was simple. Make high quality
              furniture affordable and available for the mass market.
              <br />
              <br />
              Handmade, and lovingly crafted furniture and homeware is what we
              live, breathe and design so our boutique became the hotbed for the
              interior design community.
            </p>
          </div>

          <button className="about-btn">
            Get in touch
          </button>
        </div>

        {/* Right Image */}
        <div className="about-image">
          <img
            src="/about-image.png"
            alt="About Decors"
          />
        </div>
      </div>

      <style>{`
        .about-container {
  max-width: 1440px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  align-items: stretch;
}

.about-content {
  padding: 72px 80px 56px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background: #ffffff;
}

.about-top {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.about-heading {
  margin: 0;
  max-width: 520px;
  font-family: "Clash Display", sans-serif;
  font-weight: 400;
  font-size: 32px;
  line-height: 1.3;
  color: #2a254b;
}

.about-text {
  margin: 0;
  max-width: 540px;
  font-family: "Satoshi", sans-serif;
  font-size: 16px;
  line-height: 1.8;
  color: #505977;
}

.about-btn {
  margin-top: 40px;
  width: 170px;
  height: 56px;
  border: none;
  background: #f9f9f9;
  color: #2a254b;
  font-family: "Satoshi", sans-serif;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.about-btn:hover {
  background: #ececec;
}

.about-image {
  width: 100%;
  height: 100%;
  min-height: 600px;
}

.about-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* Large Tablet */
@media (max-width: 1200px) {
  .about-content {
    padding: 60px 50px;
  }

  .about-heading {
    font-size: 28px;
  }

  .about-image {
    min-height: 500px;
  }
}

/* Tablet */
@media (max-width: 992px) {
  .about-container {
    grid-template-columns: 1fr;
  }

  .about-content {
    padding: 50px 40px;
    gap: 30px;
  }

  .about-heading {
    max-width: 100%;
    font-size: 28px;
  }

  .about-text {
    max-width: 100%;
  }

  .about-image {
    min-height: 450px;
  }

  .about-btn {
    width: 180px;
  }
}

/* Mobile */
@media (max-width: 768px) {
  .about-content {
    padding: 40px 24px;
  }

  .about-heading {
    font-size: 24px;
    line-height: 1.4;
  }

  .about-text {
    font-size: 15px;
    line-height: 1.7;
  }

  .about-btn {
    width: 100%;
    max-width: 220px;
    height: 52px;
  }

  .about-image {
    min-height: 320px;
  }
}

/* Small Mobile */
@media (max-width: 480px) {
  .about-content {
    padding: 32px 20px;
  }

  .about-heading {
    font-size: 20px;
  }

  .about-text {
    font-size: 14px;
  }

  .about-btn {
    width: 100%;
    max-width: none;
  }

  .about-image {
    min-height: 250px;
  }
}
      `}</style>
    </section>
  );
}