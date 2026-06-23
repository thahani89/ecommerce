export default function PopularProducts() {
  const products = [
    {
      name: "The Poplar suede sofa",
      price: "£980",
      image: "/sofa.png",
    },
    {
      name: "The Dandy chair",
      price: "£250",
      image: "/chair.png",
    },
    {
      name: "The Dandy chair",
      price: "£250",
      image: "/dark-chair.png",
    },
  ];

  return (
    <section className="popular-products">
      <div className="popular-container">
        <h2
          className="popular-title"
          data-aos="fade-up"
        >
          Our popular products
        </h2>

        <div className="popular-grid">
          {/* Featured Product */}
          <div
            className="product-card featured"
            data-aos="fade-right"
          >
            <div className="product-image large">
              <img
                src={products[0].image}
                alt={products[0].name}
              />
            </div>

            <div className="product-info">
              <h4>{products[0].name}</h4>
              <p>{products[0].price}</p>
            </div>
          </div>

          {/* Small Products */}
          {products.slice(1).map((product, index) => (
            <div
              key={index}
              className="product-card"
              data-aos="fade-up"
              data-aos-delay={index * 200}
            >
              <div className="product-image">
                <img
                  src={product.image}
                  alt={product.name}
                />
              </div>

              <div className="product-info">
                <h4>{product.name}</h4>
                <p>{product.price}</p>
              </div>
            </div>
          ))}
        </div>

        <div
          className="popular-button-wrapper"
          data-aos="zoom-in"
        >
          <button className="popular-btn">
            View collection
          </button>
        </div>
      </div>

      <style>{`
        .popular-products {
          width: 100%;
          background: #FFFFFF;
          padding: 64px 24px 80px;
          box-sizing: border-box;
        }

        .popular-container {
          max-width: 1280px;
          margin: 0 auto;
        }

        .popular-title {
          margin: 0 0 48px;
          font-family: 'Clash Display', sans-serif;
          font-weight: 400;
          font-size: 32px;
          line-height: 140%;
          color: #2A254B;
        }

        .popular-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr;
          gap: 24px;
          align-items: start;
        }

        .product-card {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .product-image {
          width: 100%;
          height: 375px;
          overflow: hidden;
          background: #F9F9F9;
          border-radius: 8px;
        }

        .product-image.large {
          height: 375px;
        }

        .product-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.4s ease;
        }

        .product-card:hover img {
          transform: scale(1.05);
        }

        .product-info {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .product-info h4 {
          margin: 0;
          font-family: 'Clash Display', sans-serif;
          font-size: 20px;
          font-weight: 400;
          line-height: 140%;
          color: #2A254B;
        }

        .product-info p {
          margin: 0;
          font-family: 'Satoshi', sans-serif;
          font-size: 18px;
          line-height: 150%;
          color: #2A254B;
        }

        .popular-button-wrapper {
          display: flex;
          justify-content: center;
          margin-top: 48px;
        }

        .popular-btn {
          width: 170px;
          height: 56px;
          border: none;
          background: #F9F9F9;
          color: #2A254B;
          font-family: 'Satoshi', sans-serif;
          font-size: 16px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .popular-btn:hover {
          background: #EBE8F4;
        }

        /* Large Tablet */
        @media (max-width: 1200px) {
          .popular-grid {
            grid-template-columns: 1.5fr 1fr 1fr;
          }

          .product-image,
          .product-image.large {
            height: 320px;
          }
        }

        /* Tablet */
        @media (max-width: 992px) {
          .popular-products {
            padding: 56px 20px 72px;
          }

          .popular-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .featured {
            grid-column: span 2;
          }

          .product-image,
          .product-image.large {
            height: 350px;
          }

          .popular-title {
            font-size: 28px;
          }
        }

        /* Mobile */
        @media (max-width: 768px) {
          .popular-products {
            padding: 48px 16px 64px;
          }

          .popular-grid {
            grid-template-columns: 1fr;
            gap: 32px;
          }

          .featured {
            grid-column: span 1;
          }

          .popular-title {
            font-size: 24px;
            margin-bottom: 32px;
          }

          .product-image,
          .product-image.large {
            height: 280px;
          }

          .product-info h4 {
            font-size: 18px;
          }

          .product-info p {
            font-size: 16px;
          }

          .popular-btn {
            width: 100%;
            max-width: 220px;
          }
        }

        /* Small Mobile */
        @media (max-width: 480px) {
          .popular-products {
            padding: 40px 16px 56px;
          }

          .popular-title {
            font-size: 22px;
          }

          .product-image,
          .product-image.large {
            height: 240px;
          }

          .product-info h4 {
            font-size: 16px;
          }

          .product-info p {
            font-size: 15px;
          }

          .popular-btn {
            max-width: 100%;
          }
        }
      `}</style>
    </section>
  );
}