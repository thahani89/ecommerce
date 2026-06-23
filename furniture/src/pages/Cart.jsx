import { Trash2, Plus, Minus } from "lucide-react";
import { useState } from "react";

export default function Cart() {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "The Dandy Chair",
      price: 250,
      quantity: 1,
      image: "/image1.png",
    },
    {
      id: 2,
      name: "Rustic Vase Set",
      price: 155,
      quantity: 2,
      image: "/image2.png",
    },
  ]);

  const updateQuantity = (id, type) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity:
                type === "inc"
                  ? item.quantity + 1
                  : Math.max(1, item.quantity - 1),
            }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <>
      <section className="cart-page">
        <div className="cart-container">
          <h1>Shopping Cart</h1>

          <div className="cart-layout">
            <div className="cart-items">
              {cartItems.map((item) => (
                <div className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.name} />

                  <div className="cart-info">
                    <h3>{item.name}</h3>
                    <p>£{item.price}</p>

                    <div className="qty-controls">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, "dec")
                        }
                      >
                        <Minus size={16} />
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() =>
                          updateQuantity(item.id, "inc")
                        }
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>

                  <button
                    className="delete-btn"
                    onClick={() => removeItem(item.id)}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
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

              <button className="checkout-btn">
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      </section>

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

        .cart-info{
          flex:1;
        }

        .qty-controls{
          display:flex;
          align-items:center;
          gap:12px;
          margin-top:10px;
        }

        .qty-controls button{
          border:none;
          background:#F1F1F1;
          width:32px;
          height:32px;
          cursor:pointer;
        }

        .delete-btn{
          border:none;
          background:none;
          cursor:pointer;
          color:red;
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
      `}</style>
    </>
  );
}