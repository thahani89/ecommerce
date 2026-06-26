import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Search,
  ShoppingCart,
  User,
  Menu,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import API from "../api";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchItems, setSearchItems] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const blurTimerRef = useRef(null);
  const { cartCount } = useCart();

  // start with a sensible fallback list; will be replaced by backend data when available
  const [categories, setCategories] = useState([
    "Plant pots",
    "Ceramics",
    "Tables",
    "Chairs",
    "Crockery",
    "Tableware",
    "Cutlery",
  ]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await API.get("/products/");
        if (Array.isArray(res.data)) {
          const seen = new Map();
          res.data.forEach((product) => {
            const category = product.category;
            if (!category) return;

            let slug = "";
            let name = "";
            if (typeof category === "string") {
              name = category;
              slug = category.toLowerCase().replace(/\s+/g, "-");
            } else if (typeof category === "object") {
              name = category.name || category.title || category.slug || category;
              slug = category.slug || name.toLowerCase().replace(/\s+/g, "-");
            }

            if (name && !seen.has(slug)) {
              seen.set(slug, { name, slug });
            }
          });

          if (seen.size > 0) {
            setCategories(Array.from(seen.values()));
          }
        }
      } catch (err) {
        console.error("Error fetching categories from products:", err);
      }
    };

    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchSuggestions = async () => {
      const query = searchTerm.trim();
      if (!query) {
        setSearchItems([]);
        return;
      }

      try {
        const response = await API.get(`/products/?search=${encodeURIComponent(query)}`);
        if (Array.isArray(response.data) && response.data.length > 0) {
          setSearchItems(response.data.slice(0, 6));
        } else {
          const allRes = await API.get("/products/");
          const matching = allRes.data.filter((product) => {
            const name = (product.name || "").toString().toLowerCase();
            const category =
              typeof product.category === "string"
                ? product.category.toLowerCase()
                : (product.category?.name || product.category?.slug || "").toString().toLowerCase();
            const slug = (product.slug || "").toString().toLowerCase();
            return (
              name.includes(query.toLowerCase()) ||
              category.includes(query.toLowerCase()) ||
              slug.includes(query.toLowerCase())
            );
          });
          setSearchItems(matching.slice(0, 6));
        }
      } catch (err) {
        console.error("Search suggestions failed:", err);
        setSearchItems([]);
      }
    };

    fetchSuggestions();
  }, [searchTerm]);

  const handleSuggestionSelect = (value) => {
    setSearchTerm(value);
    setShowSuggestions(false);
    navigate(`/search?q=${encodeURIComponent(value)}`);
  };

  return (
    <>
      <nav className="navbar" data-aos="fade-down">
        {/* Header */}
        <div className="navbar-header">
          <form
            className="search-form"
            onSubmit={(event) => {
              event.preventDefault();
              const trimmed = searchTerm.trim();
              if (!trimmed) return;
              navigate(`/search?q=${encodeURIComponent(trimmed)}`);
              setShowSuggestions(false);
            }}
            onFocus={() => {
              clearTimeout(blurTimerRef.current);
              setShowSuggestions(true);
            }}
            onBlur={() => {
              blurTimerRef.current = setTimeout(() => setShowSuggestions(false), 150);
            }}
          >
            <button type="submit" className="search-btn">
              <Search size={18} />
            </button>
            <input
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search products or categories"
              aria-label="Search products or categories"
            />
            {searchTerm && (
              <button
                type="button"
                className="clear-btn"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => {
                  setSearchTerm("");
                  setShowSuggestions(false);
                  setSearchItems([]);
                }}
              >
                ✕
              </button>
            )}

            {showSuggestions && searchItems.length > 0 && (
              <div className="suggestions-dropdown">
                {searchItems.map((item) => (
                  <div
                    key={item.id}
                    className="suggestion-item"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => handleSuggestionSelect(item.name || item.slug || "")}
                  >
                    <span>{item.name || item.slug || "Untitled"}</span>
                    <span className="suggestion-type">
                      {item.category?.name || item.category || item.slug || "Product"}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </form>

          <Link to="/" className="logo">
            Decors
          </Link>

          <div className="navbar-actions">
            <Link to="/cart" className="nav-icon cart-link">
              <ShoppingCart size={20} />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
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
          <NavLink to="/" end>
            {({ isActive }) => (
              <span className={isActive ? "active-link" : ""}>Home</span>
            )}
          </NavLink>
          <NavLink to="/stock">
            {({ isActive }) => (
              <span className={isActive ? "active-link" : ""}>Stock</span>
            )}
          </NavLink>
          <NavLink to="/about">
            {({ isActive }) => (
              <span className={isActive ? "active-link" : ""}>About</span>
            )}
          </NavLink>
          <NavLink to="/contact">
            {({ isActive }) => (
              <span className={isActive ? "active-link" : ""}>Contact</span>
            )}
          </NavLink>
        </div>

        {/* Categories */}
        <div className="category-links">
          {categories.map((item) => {
            const slug =
              typeof item === "string"
                ? item.toLowerCase().replace(/\s+/g, "-")
                : item.slug || (item.name && item.name.toLowerCase().replace(/\s+/g, "-"));
            const label = typeof item === "string" ? item : item.name || slug;
            const key = typeof item === "object" && item.id ? item.id : slug;
            return (
              <Link key={key} to={`/category/${slug}`}>
                {label}
              </Link>
            );
          })}
        </div>

        {/* Mobile Menu */}
        <div
          className={`mobile-menu ${
            menuOpen ? "active" : ""
          }`}
        >
          <NavLink to="/" end>
            {({ isActive }) => (
              <span
                className={isActive ? "active-link" : ""}
                onClick={() => setMenuOpen(false)}
              >
                Home
              </span>
            )}
          </NavLink>

          <NavLink to="/stock">
            {({ isActive }) => (
              <span
                className={isActive ? "active-link" : ""}
                onClick={() => setMenuOpen(false)}
              >
                Stock
              </span>
            )}
          </NavLink>

          <NavLink to="/about">
            {({ isActive }) => (
              <span
                className={isActive ? "active-link" : ""}
                onClick={() => setMenuOpen(false)}
              >
                About
              </span>
            )}
          </NavLink>

          <NavLink to="/contact">
            {({ isActive }) => (
              <span
                className={isActive ? "active-link" : ""}
                onClick={() => setMenuOpen(false)}
              >
                Contact
              </span>
            )}
          </NavLink>

          <hr />

          {categories.map((item) => {
            const slug =
              typeof item === "string"
                ? item.toLowerCase().replace(/\s+/g, "-")
                : item.slug || (item.name && item.name.toLowerCase().replace(/\s+/g, "-"));
            const label = typeof item === "string" ? item : item.name || slug;
            const key = typeof item === "object" && item.id ? item.id : slug;
            return (
              <Link
                key={key}
                to={`/category/${slug}`}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </Link>
            );
          })}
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

        .search-form{
          display:flex;
          align-items:center;
          width:320px;
          position:relative;
          background:#F4F4FF;
          border-radius:999px;
          padding:8px 12px;
          border:1px solid rgba(42,37,75,0.08);
          transition:border-color 0.2s ease;
        }

        .search-form:hover,
        .search-form:focus-within{
          border-color:#5c46ff;
        }

        .search-btn{
          border:none;
          background:transparent;
          color:#5c46ff;
          display:flex;
          align-items:center;
          justify-content:center;
          cursor:pointer;
          padding:0 6px 0 0;
        }

        .clear-btn{
          border:none;
          background:transparent;
          color:#8b87a0;
          font-size:16px;
          margin-left:8px;
          cursor:pointer;
          padding:0;
        }

        .search-form input{
          border:none;
          outline:none;
          width:100%;
          font-family:'Satoshi',sans-serif;
          font-size:14px;
          background:transparent;
          color:#2a254b;
        }

        .search-form input::placeholder{
          color:#8b87a0;
        }

        .suggestions-dropdown{
          position:absolute;
          top: calc(100% + 8px);
          left: 0;
          right: 0;
          background: #fff;
          border: 1px solid rgba(42,37,75,0.12);
          border-radius: 16px;
          box-shadow: 0 24px 80px rgba(74,62,102,0.12);
          max-height: 320px;
          overflow-y: auto;
          z-index: 20;
        }

        .suggestion-item{
          padding: 12px 14px;
          cursor: pointer;
          font-family:'Satoshi',sans-serif;
          font-size:14px;
          color:#2a254b;
          display:flex;
          justify-content:space-between;
          align-items:center;
        }

        .suggestion-item:hover{
          background:#f4efff;
        }

        .suggestion-type{
          font-size:12px;
          color:#8b87a0;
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
          position:relative;
        }

        .nav-icon:hover{
          opacity:0.7;
        }

        .cart-badge{
          position:absolute;
          top:-6px;
          right:-6px;
          min-width:18px;
          height:18px;
          padding:0 5px;
          border-radius:999px;
          background:#ff6347;
          color:white;
          font-size:12px;
          display:flex;
          align-items:center;
          justify-content:center;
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

        .page-links a,
        .page-links span {
          text-decoration:none;
          color:#2A254B;
          font-family:'Satoshi',sans-serif;
          font-size:15px;
          font-weight:500;
          transition:0.3s;
          cursor:pointer;
        }

        .page-links a:hover,
        .page-links span:hover {
          color:#726E8D;
        }

        .active-link {
          color:#5c46ff;
          border-bottom:2px solid #5c46ff;
          padding-bottom:4px;
          font-weight:700;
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

          .search-form{
            display:none;
          }

          .menu-btn{
            display:flex;
            align-items:center;
            justify-content:center;
          }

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