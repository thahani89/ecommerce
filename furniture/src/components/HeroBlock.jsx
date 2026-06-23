export default function HeroBlock() {
  return (
    <section className="hero-section">
      <div
        className="hero-container"
        data-aos="fade-right"
      >
        {/* Content */}
        <div className="hero-content">
          <h2 className="hero-title">
            The furniture brand for the future, with timeless designs
          </h2>

          <p className="hero-description">
            A new era in eco friendly furniture with Decors, the luxury
            furniture brand combining elegant design, premium materials and
            modern technology to create beautiful living spaces.
          </p>

          <button className="hero-button">
            View Collection
          </button>
        </div>

        {/* Image */}
        <div
          className="hero-image"
          data-aos="fade-left"
        >
          <img
            src="/image.png"
            alt="Furniture"
          />
        </div>
      </div>

      <style>{`
        .hero-section {
          width: 100%;
          background: #FFFFFF;
          padding: 40px 24px;
          box-sizing: border-box;
        }

        .hero-container {
          max-width: 1280px;
          margin: 0 auto;
          background: #2A254B;
          border-radius: 12px;
          overflow: hidden;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
        }

        .hero-content {
          padding: 56px 48px;
        }

        .hero-title {
          margin: 0;
          max-width: 540px;
          font-family: 'Clash Display', sans-serif;
          font-weight: 400;
          font-size: 42px;
          line-height: 1.3;
          color: #FFFFFF;
        }

        .hero-description {
          margin: 24px 0 0;
          max-width: 560px;
          font-family: 'Satoshi', sans-serif;
          font-size: 18px;
          line-height: 1.8;
          color: #CAC6DA;
        }

        .hero-button {
          margin-top: 32px;
          padding: 16px 32px;
          background: rgba(255,255,255,0.12);
          border: 1px solid rgba(255,255,255,0.15);
          color: #FFFFFF;
          border-radius: 8px;
          cursor: pointer;
          font-family: 'Satoshi', sans-serif;
          font-size: 16px;
          transition: all 0.3s ease;
        }

        .hero-button:hover {
          background: rgba(255,255,255,0.18);
        }

        .hero-image {
          height: 100%;
          min-height: 500px;
        }

        .hero-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        /* Large Tablet */
        @media (max-width: 1200px) {
          .hero-content {
            padding: 48px 40px;
          }

          .hero-title {
            font-size: 36px;
          }

          .hero-image {
            min-height: 460px;
          }
        }

        /* Tablet */
        @media (max-width: 992px) {
          .hero-container {
            grid-template-columns: 1fr;
          }

          .hero-content {
            padding: 42px 32px;
            order: 2;
          }

          .hero-image {
            min-height: 380px;
            order: 1;
          }

          .hero-title {
            max-width: 100%;
            font-size: 32px;
          }

          .hero-description {
            max-width: 100%;
          }
        }

        /* Mobile */
        @media (max-width: 768px) {
          .hero-section {
            padding: 24px 16px;
          }

          .hero-content {
            padding: 36px 20px;
          }

          .hero-title {
            font-size: 28px;
            line-height: 1.4;
          }

          .hero-description {
            font-size: 15px;
            line-height: 1.7;
          }

          .hero-button {
            width: 100%;
            max-width: 220px;
            height: 52px;
            padding: 0;
          }

          .hero-image {
            min-height: 300px;
          }
        }

        /* Small Mobile */
        @media (max-width: 480px) {
          .hero-content {
            padding: 28px 16px;
          }

          .hero-title {
            font-size: 24px;
          }

          .hero-description {
            font-size: 14px;
          }

          .hero-button {
            width: 100%;
            max-width: none;
          }

          .hero-image {
            min-height: 220px;
          }
        }
      `}</style>
    </section>
  );
}