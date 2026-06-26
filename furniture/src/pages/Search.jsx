import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import API from "../api";
import { useCart } from "../context/CartContext";

export default function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const { addItem } = useCart();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchResults = async () => {
      setLoading(true);
      setError(null);

      try {
        let response;
        try {
          response = await API.get(`/products/?search=${encodeURIComponent(query)}`);
        } catch (backendError) {
          response = null;
        }

        if (response && Array.isArray(response.data)) {
          setProducts(response.data);
        } else {
          const allRes = await API.get("/products/");
          const filtered = allRes.data.filter((product) => {
            const name = (product.name || "").toString().toLowerCase();
            const category =
              typeof product.category === "string"
                ? product.category.toLowerCase()
                : (product.category?.name || product.category?.slug || "").toString().toLowerCase();
            const slug = (product.slug || "").toString().toLowerCase();
            const search = query.toLowerCase();
            return (
              name.includes(search) ||
              category.includes(search) ||
              slug.includes(search)
            );
          });
          setProducts(filtered);
        }
      } catch (err) {
        console.error("Search failed:", err);
        setError("Unable to load search results. Please try again.");
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [query]);

  const addToCart = async (product) => {
    await addItem(product, 1);
  };

  return (
    <section className="search-page">
      <div className="search-header">
        <h1>Search Results</h1>
        <p>Showing results for "{query}"</p>
      </div>

      <div className="search-content">
        {loading ? (
          <p>Searching products...</p>
        ) : error ? (
          <p className="error-text">{error}</p>
        ) : products.length > 0 ? (
          <div className="products-grid">
            {products.map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-image">
                  <img
                    src={`http://127.0.0.1:8000${product.image}`}
                    alt={product.name}
                  />
                </div>
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p>£{product.price}</p>
                  <button className="add-to-cart-btn" onClick={() => addToCart(product)}>
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p>No results found.</p>
        )}
      </div>

      <style>{`
        .search-page {
          min-height: 100vh;
          padding: 80px 24px;
          background: #f9f9ff;
          color: #2a254b;
        }

        .search-header {
          max-width: 1280px;
          margin: 0 auto 32px;
        }

        .search-header h1 {
          margin: 0 0 10px;
          font-family: 'Clash Display', sans-serif;
          font-size: 36px;
        }

        .search-header p {
          margin: 0;
          color: #726e8d;
          font-size: 16px;
        }

        .search-content {
          max-width: 1280px;
          margin: 0 auto;
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 24px;
        }

        .product-card {
          display: flex;
          flex-direction: column;
          gap: 16px;
          border-radius: 16px;
          background: #fff;
          padding: 20px;
          box-shadow: 0 18px 60px rgba(74, 62, 102, 0.08);
        }

        .product-image {
          width: 100%;
          height: 220px;
          border-radius: 12px;
          overflow: hidden;
          background: #f6f5ff;
        }

        .product-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .product-info h3 {
          margin: 0;
          font-size: 18px;
          color: #2a254b;
        }

        .product-info p {
          margin: 0;
          font-size: 18px;
          color: #2a254b;
          font-weight: 600;
        }

        .add-to-cart-btn {
          border: none;
          background: #5c46ff;
          color: white;
          cursor: pointer;
          padding: 12px;
          border-radius: 12px;
          font-size: 15px;
          margin-top: auto;
        }

        .add-to-cart-btn:hover {
          background: #4736d5;
        }

        .error-text {
          color: #b00020;
        }
      `}</style>
    </section>
  );
}
