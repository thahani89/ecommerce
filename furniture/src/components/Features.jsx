import {
  Truck,
  CheckCircle,
  CreditCard,
  Sprout,
} from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: <Truck size={24} />,
      title: "Next day as standard",
      text: "Order before 3pm and get your order the next day as standard",
    },
    {
      icon: <CheckCircle size={24} />,
      title: "Made by true artisans",
      text: "Handmade crafted goods made with real passion and craftsmanship",
    },
    {
      icon: <CreditCard size={24} />,
      title: "Unbeatable prices",
      text: "For our materials and quality you won’t find better prices anywhere",
    },
    {
      icon: <Sprout size={24} />,
      title: "Recycled packaging",
      text: "We use 100% recycled packaging to ensure our footprint is manageable",
    },
  ];

  return (
    <section className="features-section" data-aos="fade-up">
      <div className="features-container">
        <h2
          className="features-heading"
          data-aos="fade-down"
        >
          What makes our brand different
        </h2>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div
              key={index}
              className="feature-card"
              data-aos="zoom-in"
              data-aos-delay={index * 150}
            >
              <div className="feature-icon">
                {feature.icon}
              </div>

              <div className="feature-content">
                <h4>{feature.title}</h4>
                <p>{feature.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .features-section {
          width: 100%;
          background: #FFFFFF;
          padding: 80px 24px;
          box-sizing: border-box;
        }

        .features-container {
          max-width: 1280px;
          margin: 0 auto;
        }

        .features-heading {
          margin: 0 0 64px;
          text-align: center;
          font-family: 'Clash Display', sans-serif;
          font-weight: 400;
          font-size: 32px;
          line-height: 140%;
          color: #2A254B;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }

        .feature-card {
          padding: 32px;
          background: #F9F9F9;
          border-radius: 8px;
          display: flex;
          flex-direction: column;
          gap: 20px;
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .feature-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 30px rgba(0,0,0,0.08);
        }

        .feature-icon {
          color: #2A254B;
          display: flex;
          align-items: center;
        }

        .feature-content {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .feature-content h4 {
          margin: 0;
          font-family: 'Clash Display', sans-serif;
          font-weight: 400;
          font-size: 20px;
          line-height: 140%;
          color: #2A254B;
        }

        .feature-content p {
          margin: 0;
          font-family: 'Satoshi', sans-serif;
          font-size: 16px;
          line-height: 1.6;
          color: #505977;
        }

        /* Large Tablet */
        @media (max-width: 1200px) {
          .features-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        /* Tablet */
        @media (max-width: 768px) {
          .features-section {
            padding: 64px 20px;
          }

          .features-heading {
            font-size: 28px;
            margin-bottom: 48px;
          }

          .feature-card {
            padding: 24px;
          }

          .feature-content h4 {
            font-size: 18px;
          }

          .feature-content p {
            font-size: 15px;
          }
        }

        /* Mobile */
        @media (max-width: 576px) {
          .features-section {
            padding: 48px 16px;
          }

          .features-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .features-heading {
            font-size: 24px;
            margin-bottom: 40px;
            text-align: left;
          }

          .feature-card {
            padding: 20px;
          }

          .feature-content h4 {
            font-size: 18px;
          }

          .feature-content p {
            font-size: 14px;
            line-height: 1.7;
          }
        }
      `}</style>
    </section>
  );
}