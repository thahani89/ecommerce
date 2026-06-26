import express from "express";
import cors from "cors";

const app = express();
const port = process.env.PORT || 8000;

app.use(cors());
app.use(express.json());

const stockRecords = [
  {
    id: 1,
    date: "2026-06-01",
    voucher_type: "Purchase",
    product_uuid: "prod-001",
    quantity_in: 50,
    quantity_out: 0,
    rate: 25.0,
  },
  {
    id: 2,
    date: "2026-06-03",
    voucher_type: "Purchase",
    product_uuid: "prod-002",
    quantity_in: 30,
    quantity_out: 0,
    rate: 40.0,
  },
  {
    id: 3,
    date: "2026-06-10",
    voucher_type: "Sale",
    product_uuid: "prod-001",
    quantity_in: 0,
    quantity_out: 12,
    rate: 25.0,
  },
  {
    id: 4,
    date: "2026-06-12",
    voucher_type: "Sale",
    product_uuid: "prod-002",
    quantity_in: 0,
    quantity_out: 5,
    rate: 40.0,
  },
  {
    id: 5,
    date: "2026-06-15",
    voucher_type: "Purchase",
    product_uuid: "prod-001",
    quantity_in: 20,
    quantity_out: 0,
    rate: 24.5,
  },
];

app.get(["/api/stock", "/api/stock/"], (req, res) => {
  res.json(stockRecords);
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.listen(port, () => {
  console.log(`Backend server listening on http://127.0.0.1:${port}`);
});
