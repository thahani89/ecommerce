import { useState, useEffect } from "react";
import API from "../api";
import { useCart } from "../context/CartContext";

export default function Listings() {
  const [products, setProducts] = useState([]);
  const { addItem } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await API.get("/products/");
        setProducts(response.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);
  const addToCart = async (product) => {
    await addItem(product, 1);
  };

  return (
    <section className="listings">
      <div className="listings-container">
        <h2 className="listings-title">Our Products</h2>

        <div className="products-grid">
          {products.map((product, index) => (
            <div
              key={product.id || index}
              className="product-card"
              data-aos="fade-up"
              data-aos-delay={index * 150}
            >
              <div className="product-image">
                <img
                  src={`http://127.0.0.1:8000${product.image}`}
                  alt={product.name}
                />
              </div>

              <div className="product-info">
                <h4>{product.name}</h4>
                <p>£{product.price}</p>
                <button className="add-to-cart" onClick={() => addToCart(product)}>Add to cart</button>
              </div>
            </div>
          ))}
        </div>

        <div className="button-wrapper">
          <button className="collection-btn">
            View collection
          </button>
        </div>
      </div>

      <style>{`
        .listings {
          width: 100%;
          background: #FFFFFF;
          padding: 80px 24px;
          box-sizing: border-box;
        }

        .listings-container {
          max-width: 1280px;
          margin: 0 auto;
        }

        .listings-title {
          margin: 0 0 48px;
          font-family: 'Clash Display', sans-serif;
          font-weight: 400;
          font-size: 32px;
          line-height: 140%;
          color: #2A254B;
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }

        .product-card {
          display: flex;
          flex-direction: column;
          gap: 24px;
          cursor: pointer;
        }

        .product-image {
          width: 100%;
          aspect-ratio: 305 / 375;
          overflow: hidden;
          background: #F9F9F9;
          border-radius: 8px;
        }

        .product-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.4s ease;
        }

        .product-card:hover .product-image img {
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
          font-weight: 400;
          font-size: 20px;
          line-height: 140%;
          color: #2A254B;
        }

        .product-info p {
          margin: 0;
          font-family: 'Satoshi', sans-serif;
          font-weight: 400;
          font-size: 18px;
          line-height: 150%;
          color: #2A254B;
        }

        .button-wrapper {
          display: flex;
          justify-content: center;
          margin-top: 56px;
        }

        .collection-btn {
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

        .collection-btn:hover {
          background: #EBE8F4;
        }

        @media (max-width: 1200px) {
          .products-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (max-width: 992px) {
          .listings {
            padding: 64px 20px;
          }

          .products-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .listings-title {
            font-size: 28px;
          }
        }

        @media (max-width: 768px) {
          .listings {
            padding: 48px 16px;
          }

          .products-grid {
            gap: 32px 16px;
          }

          .listings-title {
            font-size: 24px;
            margin-bottom: 32px;
          }

          .product-info h4 {
            font-size: 18px;
          }

          .product-info p {
            font-size: 16px;
          }

          .button-wrapper {
            margin-top: 40px;
          }

          .collection-btn {
            width: 220px;
          }
        }

        @media (max-width: 576px) {
          .products-grid {
            grid-template-columns: 1fr;
          }

          .listings-title {
            font-size: 22px;
          }

          .product-info h4 {
            font-size: 16px;
          }

          .product-info p {
            font-size: 15px;
          }

          .collection-btn {
            width: 100%;
            max-width: 280px;
          }
        }
      `}</style>
    </section>
  );
}
