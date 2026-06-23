import { Link } from "react-router-dom";
import {
  Search,
  ShoppingCart,
  User,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const categories = [
    "Plant pots",
    "Ceramics",
    "Tables",
    "Chairs",
    "Crockery",
    "Tableware",
    "Cutlery",
  ];

  return (
    <>
      <nav className="navbar" data-aos="fade-down">
        {/* Header */}
        <div className="navbar-header">
          <div className="search-icon">
            <Search size={20} />
          </div>

          <Link to="/" className="logo">
            Decors
          </Link>

          <div className="navbar-actions">
            <Link to="/cart" className="nav-icon">
              <ShoppingCart size={20} />
            </Link>

            <Link
              to="/profile"
              className="nav-icon user-icon"
            >
              <User size={20} />
            </Link>

            <button
              className="menu-btn"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? (
                <X size={24} />
              ) : (
                <Menu size={24} />
              )}
            </button>
          </div>
        </div>

        {/* Main Navigation */}
        <div className="page-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* Categories */}
        <div className="category-links">
          {categories.map((item) => (
            <Link
              key={item}
              to={`/category/${item
                .toLowerCase()
                .replace(/\s+/g, "-")}`}
            >
              {item}
            </Link>
          ))}
        </div>

        {/* Mobile Menu */}
        <div
          className={`mobile-menu ${
            menuOpen ? "active" : ""
          }`}
        >
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>

          <Link
            to="/about"
            onClick={() => setMenuOpen(false)}
          >
            About
          </Link>

          <Link
            to="/contact"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </Link>

          <hr />

          {categories.map((item) => (
            <Link
              key={item}
              to={`/category/${item
                .toLowerCase()
                .replace(/\s+/g, "-")}`}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </Link>
          ))}
        </div>
      </nav>

      <style>{`
        *{
          box-sizing:border-box;
        }

        .navbar{
          width:100%;
          background:#FFFFFF;
          position:sticky;
          top:0;
          z-index:1000;
          border-bottom:1px solid rgba(0,0,0,0.08);
        }

        /* HEADER */

        .navbar-header{
          max-width:1440px;
          margin-inline-end: 10px;
          padding:20px 24px;
          display:flex;
          align-items:center;
          justify-content:space-evenly;
        }

        .logo{
          text-decoration:none;
          font-family:'Clash Display',sans-serif;
          font-size:24px;
          font-weight:400;
          color:#22202E;
        }

        .search-icon{
          display:flex;
          align-items:center;
          color:#2A254B;
          cursor:pointer;
        }

        .navbar-actions{
          display:flex;
          align-items:center;
          gap:18px;
        }

        .nav-icon{
          display:flex;
          align-items:center;
          justify-content:center;
          color:#2A254B;
          text-decoration:none;
          transition:0.3s;
        }

        .nav-icon:hover{
          opacity:0.7;
        }

        .menu-btn{
          display:none;
          border:none;
          background:none;
          cursor:pointer;
          padding:0;
          color:#2A254B;
        }

        /* PAGE LINKS */

        .page-links{
          display:flex;
          justify-content:center;
          align-items:center;
          gap:32px;
          padding:14px 20px;
          border-top:1px solid rgba(0,0,0,0.05);
          border-bottom:1px solid rgba(0,0,0,0.05);
        }

        .page-links a{
          text-decoration:none;
          color:#2A254B;
          font-family:'Satoshi',sans-serif;
          font-size:15px;
          font-weight:500;
          transition:0.3s;
        }

        .page-links a:hover{
          color:#726E8D;
        }

        /* CATEGORY LINKS */

        .category-links{
          display:flex;
          justify-content:center;
          align-items:center;
          flex-wrap:wrap;
          gap:40px;
          padding:18px 20px;
          background:#FFFFFF;
        }

        .category-links a{
          text-decoration:none;
          color:#726E8D;
          font-family:'Satoshi',sans-serif;
          font-size:16px;
          transition:0.3s;
          white-space:nowrap;
        }

        .category-links a:hover{
          color:#2A254B;
        }

        /* MOBILE MENU */

        .mobile-menu{
          display:none;
          flex-direction:column;
          gap:16px;
          padding:20px;
          background:#FFFFFF;
          border-top:1px solid rgba(0,0,0,0.08);
        }

        .mobile-menu.active{
          display:flex;
        }

        .mobile-menu a{
          text-decoration:none;
          color:#2A254B;
          font-family:'Satoshi',sans-serif;
          font-size:16px;
        }

        .mobile-menu hr{
          border:none;
          border-top:1px solid #E5E5E5;
          margin:8px 0;
        }

        /* TABLET */

        @media (max-width:1024px){

          .category-links{
            gap:24px;
          }

          .page-links{
            gap:24px;
          }
        }

        /* MOBILE */

        @media (max-width:768px){

          .page-links,
          .category-links{
            display:none;
          }

          .menu-btn{
            display:flex;
            align-items:center;
            justify-content:center;
          }

          .search-icon,
          .user-icon{
            display:none;
          }

          .navbar-header{
            padding:18px 16px;
          }

          .logo{
            font-size:22px;
          }
        }

        @media (max-width:480px){

          .navbar-header{
            padding:16px;
          }

          .logo{
            font-size:20px;
          }

          .navbar-actions{
            gap:14px;
          }

          .mobile-menu{
            padding:16px;
          }

          .mobile-menu a{
            font-size:15px;
          }
        }
      `}</style>
    </>
  );
}