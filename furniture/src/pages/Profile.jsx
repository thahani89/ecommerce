import React, { useState, useEffect } from "react";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Package,
} from "lucide-react";

import API from "../api"; // Adjust path if needed

export default function Profile() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    API.get("/orders/")
      .then((res) => {
        setOrders(res.data);
      })
      .catch((err) => {
        console.error("Failed to fetch orders:", err);
      });
  }, []);

  return (
    <>
      <section className="profile-page">
        <div className="profile-container">

          <div className="profile-card">
            <div className="profile-avatar">
              <User size={50} />
            </div>

            <h2>User Profile</h2>
            <p>Premium Customer</p>

            <button>Edit Profile</button>
          </div>

          <div className="profile-details">
            <h3>Personal Information</h3>

            <div className="info-item">
              <Mail size={18} />
              <span>user@example.com</span>
            </div>

            <div className="info-item">
              <Phone size={18} />
              <span>+91 9876543210</span>
            </div>

            <div className="info-item">
              <MapPin size={18} />
              <span>Kerala, India</span>
            </div>

            <h3>Recent Orders</h3>

            {orders.length > 0 ? (
              orders.slice(0, 5).map((order) => (
                <div
                  key={order.id}
                  className="order-card"
                >
                  <Package size={18} />
                  <span>
                    Order #{order.id}
                    {order.status && ` - ${order.status}`}
                    {order.total_amount &&
                      ` - ₹${order.total_amount}`}
                  </span>
                </div>
              ))
            ) : (
              <div className="order-card">
                <Package size={18} />
                <span>No orders found</span>
              </div>
            )}
          </div>

        </div>
      </section>

      <style>{`
        .profile-page{
          background:#F9F9F9;
          min-height:100vh;
          padding:80px 24px;
        }

        .profile-container{
          max-width:1200px;
          margin:auto;
          display:grid;
          grid-template-columns:350px 1fr;
          gap:30px;
        }

        .profile-card,
        .profile-details{
          background:#fff;
          border-radius:12px;
          padding:30px;
        }

        .profile-card{
          text-align:center;
        }

        .profile-avatar{
          width:100px;
          height:100px;
          margin:auto;
          border-radius:50%;
          background:#F4F4F4;
          display:flex;
          align-items:center;
          justify-content:center;
          color:#2A254B;
        }

        .profile-card h2{
          margin:20px 0 10px;
          color:#2A254B;
        }

        .profile-card button{
          margin-top:20px;
          width:100%;
          height:50px;
          background:#2A254B;
          color:#fff;
          border:none;
          cursor:pointer;
          border-radius:8px;
        }

        .info-item,
        .order-card{
          display:flex;
          align-items:center;
          gap:12px;
          padding:16px;
          background:#F9F9F9;
          margin-top:12px;
          border-radius:8px;
        }

        .profile-details h3{
          color:#2A254B;
          margin-top:0;
        }

        @media(max-width:768px){
          .profile-container{
            grid-template-columns:1fr;
          }
        }
      `}</style>
    </>
  );
}