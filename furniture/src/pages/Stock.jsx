import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

export default function Stock() {
  const [stocks, setStocks] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadLocalStock = async () => {
      const response = await fetch("/stock-data.json");
      if (!response.ok) {
        throw new Error("Local stock data not available");
      }
      return response.json();
    };

    const fetchStock = async () => {
      setLoading(true);
      try {
        const localData = await loadLocalStock();
        setStocks(localData);
        if (localData.length > 0) {
          setSelectedId(localData[0].id);
        }
        setError(null);
      } catch (err) {
        console.error("Failed to load stock list:", err);
        setError("Unable to load stock records. Please refresh the page.");
        setStocks([]);
      } finally {
        setLoading(false);
      }
    };

    fetchStock();
  }, []);

  const stockRows = useMemo(() => {
    const totals = {};
    const ordered = [...stocks].sort((a, b) => {
      const dateA = new Date(a.date || "");
      const dateB = new Date(b.date || "");
      return dateA - dateB || (a.id || 0) - (b.id || 0);
    });

    const remainingById = ordered.reduce((acc, item) => {
      const uuid = item.product_uuid || "";
      const prev = totals[uuid] ?? 0;
      const qtyIn = Number(item.quantity_in) || 0;
      const qtyOut = Number(item.quantity_out) || 0;
      const remaining = prev + qtyIn - qtyOut;
      totals[uuid] = remaining;
      acc[item.id] = remaining;
      return acc;
    }, {});

    return stocks.map((item) => ({
      ...item,
      remaining: remainingById[item.id] ?? 0,
    }));
  }, [stocks]);

  const selectedStock = useMemo(
    () => stockRows.find((item) => item.id === selectedId) || stockRows[0] || null,
    [selectedId, stockRows]
  );

  return (
    <section className="stock-page">
      <div className="stock-container">
        <div className="stock-header">
          <div>
            <h1>Stock Posting</h1>
            <p>Choose a stock record to view the remaining quantity for that product.</p>
          </div>
          <Link to="/" className="back-link">
            Back to Home
          </Link>
        </div>

        {loading ? (
          <p>Loading stock records...</p>
        ) : error ? (
          <p className="error-text">{error}</p>
        ) : (
          <div className="stock-layout">
            <div className="stock-table-wrap">
              <table className="stock-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Date</th>
                    <th>Voucher</th>
                    <th>Product UUID</th>
                    <th>Qty In</th>
                    <th>Qty Out</th>
                    <th>Rate</th>
                    <th>Remaining</th>
                  </tr>
                </thead>
                <tbody>
                  {stockRows.map((stock) => (
                    <tr
                      key={stock.id}
                      className={stock.id === selectedStock?.id ? "selected-row" : ""}
                      onClick={() => setSelectedId(stock.id)}
                    >
                      <td>{stock.id}</td>
                      <td>{stock.date}</td>
                      <td>{stock.voucher_type}</td>
                      <td>{stock.product_uuid}</td>
                      <td>{stock.quantity_in}</td>
                      <td>{stock.quantity_out}</td>
                      <td>{stock.rate}</td>
                      <td>{stock.remaining}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .stock-page {
          padding: 80px 24px;
          background: #f7f6ff;
          min-height: 100vh;
        }

        .stock-container {
          max-width: 1280px;
          margin: 0 auto;
          color: #2a254b;
        }

        .stock-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-bottom: 32px;
        }

        .stock-header h1 {
          margin: 0 0 8px;
          font-family: 'Clash Display', sans-serif;
          font-size: 36px;
        }

        .stock-header p {
          margin: 0;
          max-width: 680px;
          font-size: 16px;
          line-height: 1.6;
        }

        .back-link {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 12px 18px;
          background: #2a254b;
          color: #fff;
          border-radius: 10px;
          text-decoration: none;
          font-size: 14px;
        }

        .stock-layout {
          display: block;
          gap: 24px;
        }

        .stock-table-wrap {
          overflow-x: auto;
          background: #fff;
          border-radius: 20px;
          padding: 22px;
          box-shadow: 0 18px 60px rgba(74, 62, 102, 0.08);
        }

        .stock-table {
          width: 100%;
          border-collapse: collapse;
          min-width: 750px;
        }

        .stock-table th,
        .stock-table td {
          padding: 16px 18px;
          text-align: left;
          font-size: 14px;
          border-bottom: 1px solid rgba(42, 37, 75, 0.08);
        }

        .stock-table th {
          background: #faf7ff;
          font-weight: 600;
          color: #2a254b;
        }

        .stock-table tbody tr {
          cursor: pointer;
          transition: background 0.2s ease;
        }

        .stock-table tbody tr:hover {
          background: #f4efff;
        }

        .selected-row {
          background: #e8e1ff;
        }

        .stock-card {
          background: #fff;
          border-radius: 24px;
          padding: 24px;
          box-shadow: 0 18px 60px rgba(74, 62, 102, 0.08);
        }

        .stock-card h2 {
          margin: 0 0 16px;
          font-size: 20px;
          color: #2a254b;
        }

        .stock-card p {
          margin: 10px 0;
          font-size: 15px;
          line-height: 1.7;
        }

        .remaining-value {
          margin-top: 18px;
          font-size: 18px;
        }

        .summary-card {
          border: 1px solid rgba(42, 37, 75, 0.08);
        }

        .error-text {
          color: #b00020;
          font-weight: 600;
        }

        @media (max-width: 1024px) {
          .stock-layout {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 720px) {
          .stock-header {
            flex-direction: column;
            align-items: flex-start;
          }

          .stock-table th,
          .stock-table td {
            padding: 14px 12px;
          }

          .back-link {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
}
