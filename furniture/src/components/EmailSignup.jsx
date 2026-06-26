const subscribe = async () => {

  await API.post(
    "/newsletter/subscribe/",
    {
      email
    }
  );

  alert("Subscribed");
};
export default function EmailSignup() {
  return (
    <section className="signup-section">
      <div className="signup-card">
        <div className="signup-content">
          <h2 className="signup-title">
            Join the club and get the benefits
          </h2>

          <p className="signup-description">
            Sign up for our newsletter and receive exclusive offers on new
            ranges, sales, pop up stores and more.
          </p>
        </div>

        <form className="signup-form">
          <input
            type="email"
            placeholder="your@email.com"
            className="signup-input"
          />

          <button
            type="submit"
            className="signup-button"
          >
            Sign up
          </button>
        </form>
      </div>

      <style>{`
        .signup-section {
          width: 100%;
          background: #F9F9F9;
          padding: 60px 24px;
          box-sizing: border-box;
        }

        .signup-card {
          max-width: 1273px;
          margin: 0 auto;
          background: #FFFFFF;
          padding: 72px 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .signup-content {
          max-width: 580px;
        }

        .signup-title {
          margin: 0;
          font-family: 'Clash Display', sans-serif;
          font-weight: 400;
          font-size: 36px;
          line-height: 140%;
          color: #2A254B;
        }

        .signup-description {
          margin: 16px auto 0;
          max-width: 470px;
          font-family: 'Satoshi', sans-serif;
          font-size: 16px;
          line-height: 150%;
          color: #2A254B;
        }

        .signup-form {
          margin-top: 48px;
          width: 100%;
          max-width: 472px;
          display: flex;
        }

        .signup-input {
          flex: 1;
          height: 56px;
          border: none;
          outline: none;
          background: #F9F9F9;
          padding: 0 24px;
          font-family: 'Satoshi', sans-serif;
          font-size: 16px;
          color: #2A254B;
        }

        .signup-input::placeholder {
          color: #8C8C8C;
        }

        .signup-button {
          width: 118px;
          height: 56px;
          border: none;
          background: #2A254B;
          color: #FFFFFF;
          cursor: pointer;
          font-family: 'Satoshi', sans-serif;
          font-size: 16px;
          flex-shrink: 0;
          transition: 0.3s ease;
        }

        .signup-button:hover {
          opacity: 0.9;
        }

        /* Large Tablet */
        @media (max-width: 1024px) {
          .signup-card {
            padding: 60px 30px;
          }

          .signup-title {
            font-size: 32px;
          }
        }

        /* Tablet */
        @media (max-width: 768px) {
          .signup-section {
            padding: 48px 20px;
          }

          .signup-card {
            padding: 50px 24px;
          }

          .signup-title {
            font-size: 28px;
          }

          .signup-description {
            font-size: 15px;
          }
        }

        /* Mobile */
        @media (max-width: 480px) {
          .signup-section {
            padding: 32px 16px;
          }

          .signup-card {
            padding: 40px 20px;
          }

          .signup-title {
            font-size: 24px;
          }

          .signup-description {
            font-size: 14px;
            line-height: 1.7;
          }

          .signup-form {
            flex-direction: column;
            gap: 12px;
          }

          .signup-input,
          .signup-button {
            width: 100%;
          }

          .signup-button {
            height: 52px;
          }
        }
      `}</style>
    </section>
  );
}