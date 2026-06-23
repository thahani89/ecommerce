import {
  FaLinkedin,
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaPinterest,
} from "react-icons/fa";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Left Links */}
        <div className="footer-links">
          <div className="footer-column">
            <h4>Menu</h4>
            <a href="/">New arrivals</a>
            <a href="/">Best sellers</a>
            <a href="/">Recently viewed</a>
            <a href="/">Popular this week</a>
            <a href="/">All products</a>
          </div>

          <div className="footer-column">
            <h4>Categories</h4>
            <a href="/">Crockery</a>
            <a href="/">Furniture</a>
            <a href="/">Homeware</a>
            <a href="/">Plant pots</a>
            <a href="/">Chairs</a>
            <a href="/">Crockery</a>
          </div>

          <div className="footer-column">
            <h4>Our company</h4>
            <a href="/">About us</a>
            <a href="/">Vacancies</a>
            <a href="/">Contact us</a>
            <a href="/">Privacy</a>
            <a href="/">Returns policy</a>
          </div>
        </div>

        {/* Newsletter */}
        <div className="newsletter">
          <h4>Join our mailing list</h4>

          <form className="newsletter-form">
            <input
              type="email"
              placeholder="your@email.com"
            />
            <button type="submit">
              Sign up
            </button>
          </form>
        </div>
      </div>

      {/* Divider */}
      <div className="footer-divider"></div>

      {/* Bottom */}
      <div className="footer-bottom">
        <p>Copyright 2026 Decors LTD</p>

        <div className="social-links">
            <FaLinkedin size={20} />
            <FaFacebook size={20} />
            <FaInstagram size={20} />
            <FaTwitter size={20} />
            <FaPinterest size={20} />
        </div>
    </div>
      <style>{`
        .footer {
  background: #2A254B;
  color: #FFFFFF;
  width: 100%;
  padding: 58px 24px 24px;
  box-sizing: border-box;
}

.footer-container {
  max-width: 1280px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  gap: 80px;
  flex-wrap: wrap;
}

.footer-links {
  display: flex;
  gap: 80px;
  flex-wrap: wrap;
}

.footer-column {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.footer-column h4,
.newsletter h4 {
  margin: 0 0 8px;
  font-family: "Clash Display", sans-serif;
  font-size: 16px;
  font-weight: 400;
}

.footer-column a {
  text-decoration: none;
  color: #fff;
  font-family: "Satoshi", sans-serif;
  font-size: 14px;
  transition: 0.3s;
}

.footer-column a:hover {
  opacity: 0.7;
}

.newsletter {
  flex: 1;
  min-width: 320px;
  max-width: 630px;
}

.newsletter-form {
  display: flex;
  width: 100%;
}

.newsletter-form input {
  flex: 1;
  height: 56px;
  border: none;
  outline: none;
  padding: 0 24px;
  background: rgba(255, 255, 255, 0.15);
  color: #fff;
  font-family: "Satoshi", sans-serif;
  font-size: 16px;
}

.newsletter-form input::placeholder {
  color: rgba(255, 255, 255, 0.8);
}

.newsletter-form button {
  width: 118px;
  border: none;
  background: #fff;
  color: #2A254B;
  font-family: "Satoshi", sans-serif;
  font-size: 16px;
  cursor: pointer;
  flex-shrink: 0;
}

.footer-divider {
  max-width: 1280px;
  margin: 48px auto 24px;
  border-top: 1px solid #4e4d93;
}

.footer-bottom {
  max-width: 1280px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.footer-bottom p {
  margin: 0;
  font-family: "Satoshi", sans-serif;
  font-size: 14px;
}

.social-links {
  display: flex;
  gap: 24px;
  cursor: pointer;
}

/* Large Tablet */
@media (max-width: 1024px) {
  .footer-container {
    flex-direction: column;
    gap: 50px;
  }

  .footer-links {
    gap: 50px;
  }

  .newsletter {
    max-width: 100%;
  }
}

/* Tablet */
@media (max-width: 768px) {
  .footer {
    padding: 40px 20px 24px;
  }

  .footer-links {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 32px;
  }

  .footer-bottom {
    flex-direction: column;
    gap: 16px;
    text-align: center;
  }
}

/* Mobile */
@media (max-width: 480px) {
  .footer-links {
    grid-template-columns: 1fr;
  }

  .newsletter {
    min-width: 100%;
  }

  .newsletter-form {
    flex-direction: row;
  }

  .newsletter-form input {
    padding: 0 16px;
    font-size: 14px;
  }

  .newsletter-form button {
    width: 100px;
    font-size: 14px;
  }

  .social-links {
    display: none;
  }

  .footer-bottom p {
    font-size: 13px;
  }
}
      `}</style>
    </footer>
  );
}