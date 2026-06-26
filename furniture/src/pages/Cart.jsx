import { useCart } from "../context/CartContext";
import { useAuth } from "../utils/auth";
import { Link } from "react-router-dom";
import API from "../api";
import { useState } from "react";

export default function Cart() {
  const { cart, cartLoading, updateItem, removeItem } = useCart();
  const authenticated = useAuth();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const subtotal = cart.reduce(
    (sum, item) => sum + (item.price || item.product?.price || 0) * (item.quantity || item.qty || item.count || 1),
    0
  );

  const getCartItemId = (item) => {
    return (
      item.product?.id ||
      item.product?.pk ||
      item.product_id ||
      item.product?.product_id ||
      item.id ||
      item.cart_item_id ||
      item.line_item_id ||
      null
    );
  };

  const findImageField = (obj, visited = new Set()) => {
    if (!obj || typeof obj !== "object") return null;
    if (visited.has(obj)) return null;
    visited.add(obj);

    for (const [key, value] of Object.entries(obj)) {
      if (typeof value === "string") {
        const normalized = value.trim();
        if (/^(https?:)?\/\/.+\.(png|jpe?g|webp|gif|svg)(\?.*)?$/i.test(normalized)) {
          return normalized.startsWith("http") ? normalized : `http:${normalized}`;
        }
        if (/^(\/media\/|\/uploads\/|\/static\/).+\.(png|jpe?g|webp|gif|svg)(\?.*)?$/i.test(normalized)) {
          return normalized;
        }
        if (/\.(png|jpe?g|webp|gif|svg)(\?.*)?$/i.test(normalized) && normalized.includes("/")) {
          return normalized;
        }
      }

      if (typeof value === "object") {
        const nested = findImageField(value, visited);
        if (nested) return nested;
      }
    }

    return null;
  };

  const getImageUrl = (item) => {
    const imageField =
      item.image ||
      item.image_url ||
      item.product?.image ||
      item.product?.image_url ||
      item.product?.thumbnail ||
      item.product?.thumbnail?.url ||
      item.product?.image?.url ||
      findImageField(item);

    if (!imageField) {
      console.debug("Cart item missing image field:", item);
      return null;
    }

    return imageField.startsWith("http")
      ? imageField
      : `http://127.0.0.1:8000${imageField}`;
  };

  const getStockValue = (item) => {
    const stockFields = [
      "available_quantity",
      "quantity_available",
      "stock_quantity",
      "stock",
      "count_in_stock",
      "in_stock",
      "available",
      "quantity",
      "qty",
    ];

    const source = item.product || item;
    for (const field of stockFields) {
      const value = source?.[field];
      if (typeof value === "number" && Number.isFinite(value)) {
        return value;
      }
      if (typeof value === "string" && value.trim() !== "" && !Number.isNaN(Number(value))) {
        return Number(value);
      }
    }

    return null;
  };

  const checkout = async () => {
    if (!authenticated) {
      alert("Please log in to checkout.");
      return;
    }

    try {
      const res = await API.post("/orders/create/");
      alert(`Order #${res.data.order_id} created`);
    } catch (err) {
      alert("Checkout failed");
    }
  };

  if (cartLoading) {
    return (
      <section className="cart-page">
        <div className="cart-container">
          <h1>Shopping Cart</h1>
          <p>Loading cart...</p>
        </div>
      </section>
    );
  }

  if (!authenticated && !cart.length) {
    return (
      <section className="cart-page">
        <div className="cart-container">
          <h1>Shopping Cart</h1>
          <p>Please log in to view your cart.</p>
          <Link to="/login" className="checkout-btn">
            Go to Login
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="cart-page">
        <div className="cart-container">
          <h1>Shopping Cart</h1>

          <div className="cart-layout">
            <div className="cart-items">
              {cart.length ? (
                cart.map((item) => {
                  const imageUrl = getImageUrl(item);
                  return (
                    <div className="cart-item" key={item.id || item.product?.id || item.product?.pk || Math.random()}>
                      {imageUrl ? (
                        <img src={imageUrl} alt={item.name || item.product?.name || "Cart item"} />
                      ) : (
                        <div className="cart-image-placeholder">No image</div>
                      )}

                      <div className="cart-info">
  <h3>{item.name || item.product?.name}</h3>

  <p className="price">
    £{item.price || item.product?.price}
  </p>

  <div className="qty-controls">
    <button
      onClick={() => {
        const currentQty =
          item.quantity || item.qty || item.count || 1;
        const itemId = getCartItemId(item);

        if (currentQty > 1) {
          updateItem(itemId, currentQty - 1);
        } else {
          removeItem(itemId);
        }
      }}
    >
      −
    </button>

    <span>{item.quantity || item.qty || item.count || 1}</span>

    <button
      disabled={(() => {
        const availableStock = getStockValue(item);
        const currentQty =
          item.quantity || item.qty || item.count || 1;

        if (availableStock == null) return false;

        return (
          Math.max(availableStock - currentQty, 0) === 0
        );
      })()}
      onClick={() => {
        const currentQty =
          item.quantity || item.qty || item.count || 1;
        const itemId = getCartItemId(item);

        updateItem(itemId, currentQty + 1);
      }}
    >
      +
    </button>
  </div>

  {(() => {
    const availableStock = getStockValue(item);
    const currentQty =
      item.quantity || item.qty || item.count || 1;

    if (availableStock == null) {
      return null;
    }

    const remainingStock = Math.max(
      availableStock - currentQty,
      0
    );

    return remainingStock === 0 ? (
      <p className="stock-label out-of-stock">
        Out of stock
      </p>
    ) : (
      <p className="stock-label">
        Remaining:
        <strong> {remainingStock}</strong>
      </p>
    );
  })()}
  <button
  className="size-chart-btn"
  onClick={() => setSelectedProduct(item.product || item)}
>
  View Size Chart
</button>

  <button
    className="delete-btn"
    onClick={() =>
      removeItem(getCartItemId(item))
    }
  >
    Remove
  </button>
</div>
                    </div>
                  );
                })
              ) : (
                <p>Your cart is empty.</p>
              )}
            </div>

            <div className="cart-summary">
              <h2>Order Summary</h2>

              <div className="summary-row">
                <span>Subtotal</span>
                <span>£{subtotal}</span>
              </div>

              <div className="summary-row">
                <span>Shipping</span>
                <span>Free</span>
              </div>

              <div className="summary-row total">
                <span>Total</span>
                <span>£{subtotal}</span>
              </div>

              <button
                className="checkout-btn"
                onClick={checkout}
              >
                {authenticated ? "Proceed to Checkout" : "Login to Checkout"}
              </button>
            </div>
          </div>
        </div>
      </section>
{selectedProduct && (
  <div
    className="size-chart-overlay"
    onClick={() => setSelectedProduct(null)}
  >
    <div
      className="size-chart-modal"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="size-header">
        <h2>Size Chart</h2>

        <button
          className="close-size"
          onClick={() => setSelectedProduct(null)}
        >
          ✕
        </button>
      </div>

      <table className="size-table">
  <thead>
    <tr>
      <th>Size</th>
      <th>Width</th>
      <th>Depth</th>
      <th>Height</th>
      <th>Diameter</th>
      <th>Capacity</th>
    </tr>
  </thead>

  <tbody>
    {(selectedProduct?.sizes || []).map((size) => (
      <tr key={size.id}>
        <td>{size.size_name}</td>
        <td>{size.width ? `${size.width} ${size.unit}` : "-"}</td>
        <td>{size.depth ? `${size.depth} ${size.unit}` : "-"}</td>
        <td>{size.height ? `${size.height} ${size.unit}` : "-"}</td>
        <td>{size.diameter ? `${size.diameter} ${size.unit}` : "-"}</td>
        <td>{size.capacity || "-"}</td>
      </tr>
    ))}
  </tbody>
</table>
    </div>
  </div>
)}
      <style>{`
        .cart-page{
          padding:80px 24px;
          background:#F9F9F9;
          min-height:100vh;
        }

        .cart-container{
          max-width:1280px;
          margin:auto;
        }

        .cart-container h1{
          font-family:'Clash Display';
          color:#2A254B;
          margin-bottom:40px;
        }

        .cart-layout{
          display:grid;
          grid-template-columns:2fr 1fr;
          gap:30px;
        }

        .cart-items{
          display:flex;
          flex-direction:column;
          gap:20px;
        }

        .cart-item{
          background:#fff;
          padding:20px;
          display:flex;
          gap:20px;
          align-items:center;
          border-radius:8px;
        }

        .cart-item img{
          width:120px;
          height:120px;
          object-fit:cover;
          border-radius:8px;
        }

        .cart-image-placeholder{
          width:120px;
          height:120px;
          background:#F1F1F1;
          border-radius:8px;
          display:flex;
          align-items:center;
          justify-content:center;
          color:#777;
          font-size:14px;
        }

        .cart-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.price {
  margin: 8px 0 14px;
  font-size: 18px;
  color: #2A254B;
}

.qty-controls {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: 6px;
}

.qty-controls button {
  width: 36px;
  height: 36px;
  border: none;
  border-radius: 6px;
  background: #f1f1f1;
  cursor: pointer;
  font-size: 18px;
}

.qty-controls button:hover:not(:disabled) {
  background: #e4e4e4;
}

.qty-controls button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.qty-controls span {
  min-width: 20px;
  text-align: center;
  font-weight: 600;
}

.stock-label {
  margin-top: 12px;
  font-size: 14px;
  color: #555;
}

.stock-label strong {
  color: #2A254B;
}

.stock-label.out-of-stock {
  color: #d32f2f;
  font-weight: 600;
}

.delete-btn {
  margin-top: 16px;
  align-self: flex-start;
  background: none;
  border: none;
  color: #d32f2f;
  cursor: pointer;
  font-weight: 500;
}

.delete-btn:hover {
  text-decoration: underline;
}

        .cart-summary{
          background:#fff;
          padding:24px;
          border-radius:8px;
          height:fit-content;
        }

        .summary-row{
          display:flex;
          justify-content:space-between;
          margin:18px 0;
        }

        .total{
          font-weight:bold;
          font-size:18px;
        }

        .checkout-btn{
          width:100%;
          height:56px;
          border:none;
          background:#2A254B;
          color:#fff;
          cursor:pointer;
          margin-top:20px;
        }
        
        @media(max-width:768px){
          .cart-layout{
            grid-template-columns:1fr;
          }

          .cart-item{
            flex-direction:column;
            text-align:center;
          }
        }
          .size-chart-btn{
  margin-top:12px;
  padding:10px 18px;
  border:1px solid #2A254B;
  background:#fff;
  color:#2A254B;
  border-radius:6px;
  cursor:pointer;
  font-size:14px;
  transition:.3s;
}

.size-chart-btn:hover{
  background:#2A254B;
  color:#fff;
}

.size-chart-overlay{
  position:fixed;
  inset:0;
  background:rgba(0,0,0,.55);
  display:flex;
  justify-content:center;
  align-items:center;
  z-index:9999;
}

.size-chart-modal{
  width:700px;
  max-width:95%;
  background:#fff;
  border-radius:12px;
  padding:28px;
}

.size-header{
  display:flex;
  justify-content:space-between;
  align-items:center;
  margin-bottom:20px;
}

.close-size{
  border:none;
  background:none;
  font-size:22px;
  cursor:pointer;
}

.size-table{
  width:100%;
  border-collapse:collapse;
}

.size-table th{
  background:#2A254B;
  color:#fff;
  padding:14px;
}

.size-table td{
  padding:14px;
  text-align:center;
  border:1px solid #ddd;
}

.size-table tr:nth-child(even){
  background:#f8f8f8;
}
      `}</style>
    </>
  );
}
