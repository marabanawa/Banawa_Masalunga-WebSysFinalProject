const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const DB_FILE = path.join(__dirname, "data", "db.json");

app.use(cors());
app.use(express.json());

function seed() {
  return {
    business: { name: "My Cafe", owner: "Admin" },
    products: [
      { id: 1, name: "Iced Coffee", category: "Beverages", price: 75, stock: 80, minStock: 20 },
      { id: 2, name: "Milk Tea", category: "Beverages", price: 80, stock: 65, minStock: 20 },
      { id: 3, name: "Cheesecake", category: "Desserts", price: 120, stock: 40, minStock: 10 },
      { id: 4, name: "Brownie", category: "Desserts", price: 90, stock: 5, minStock: 10 }
    ],
    sales: [],
    stockMovements: []
  };
}

function readDB() {
  if (!fs.existsSync(DB_FILE)) writeDB(seed());
  return JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
}

function writeDB(db) {
  fs.mkdirSync(path.dirname(DB_FILE), { recursive: true });
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
}

function nextId(items) {
  return items.length ? Math.max(...items.map(x => Number(x.id) || 0)) + 1 : 1;
}

function validQty(q) {
  return Number.isInteger(Number(q)) && Number(q) > 0;
}

function notFound(res, message = "Record not found") {
  return res.status(404).json({ error: message });
}

function bad(res, message) {
  return res.status(400).json({ error: message });
}

app.get("/api/health", (_req, res) => res.json({ status: "ok", service: "MunchTrack API" }));

app.get("/api/products", (req, res) => {
  const db = readDB();
  const q = String(req.query.q || "").toLowerCase();
  res.json(db.products.filter(p => !q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)));
});

app.get("/api/products/:id", (req, res) => {
  const p = readDB().products.find(x => x.id === Number(req.params.id));
  return p ? res.json(p) : notFound(res, "Product not found");
});

app.post("/api/products", (req, res) => {
  const { name, category, price, stock, minStock, image } = req.body;
  if (!String(name || "").trim() || !String(category || "").trim()) return bad(res, "Name and category are required");
  if (![price, stock, minStock].every(v => Number.isFinite(Number(v)) && Number(v) >= 0)) return bad(res, "Price, stock, and minimum stock must be non-negative numbers");
  
  const db = readDB();
  const product = { 
      id: nextId(db.products), 
      name: String(name).trim(), 
      category: String(category).trim(), 
      price: Number(price), 
      stock: Number(stock), 
      minStock: Number(minStock),
      image: image || "" // Saves the base64 image string
  };
  
  db.products.push(product); writeDB(db);
  res.status(201).json(product);
});

app.patch("/api/products/:id", (req, res) => {
  const db = readDB(), p = db.products.find(x => x.id === Number(req.params.id));
  if (!p) return notFound(res, "Product not found");

  for (const key of ["name", "category", "price", "stock", "minStock", "image"]) {
    if (req.body[key] !== undefined) {
      if (["price", "stock", "minStock"].includes(key) && (!Number.isFinite(Number(req.body[key])) || Number(req.body[key]) < 0)) return bad(res, `${key} must be a non-negative number`);
      p[key] = ["price", "stock", "minStock"].includes(key) ? Number(req.body[key]) : String(req.body[key]).trim();
    }
  }
  writeDB(db); res.json(p);
});

app.delete("/api/products/:id", (req, res) => {
  const db = readDB(), id = Number(req.params.id), idx = db.products.findIndex(p => p.id === id);
  if (idx < 0) return notFound(res, "Product not found");
  db.products.splice(idx, 1); writeDB(db); res.json({ success: true });
});

function moveStock(req, res, direction) {
  const { productId, quantity, note = "" } = req.body;
  if (!validQty(quantity)) return bad(res, "Quantity must be a positive whole number");

  const db = readDB(), p = db.products.find(x => x.id === Number(productId));
  if (!p) return notFound(res, "Product not found");

  const qty = Number(quantity);
  if (direction === "out" && p.stock < qty) return bad(res, "Not enough stock");
  p.stock += direction === "in" ? qty : -qty;

  const movement = { id: nextId(db.stockMovements), productId: p.id, productName: p.name, type: direction, quantity: qty, note: String(note), date: new Date().toISOString() };
  db.stockMovements.unshift(movement); writeDB(db);
  res.status(201).json({ product: p, movement });
}

app.post("/api/stock/in", (req, res) => moveStock(req, res, "in"));
app.post("/api/stock/out", (req, res) => moveStock(req, res, "out"));
app.get("/api/stock/movements", (_req, res) => res.json(readDB().stockMovements));

app.get("/api/sales", (_req, res) => res.json(readDB().sales));
app.post("/api/sales", (req, res) => {
  const { items, payment } = req.body;
  if (!Array.isArray(items) || !items.length) return bad(res, "At least one sale item is required");
  if (!String(payment || "").trim()) return bad(res, "Payment method is required");
  const db = readDB();
  const normalized = [];

  for (const item of items) {
    if (!validQty(item.quantity ?? item.qty)) return bad(res, "Each item quantity must be a positive whole number");
    const product = db.products.find(p => p.id === Number(item.productId ?? item.id));
    if (!product) return notFound(res, `Product ${item.productId ?? item.id} not found`);
    const quantity = Number(item.quantity ?? item.qty);
    if (product.stock < quantity) return bad(res, `Insufficient stock for ${product.name}`);
    normalized.push({ productId: product.id, name: product.name, price: product.price, quantity, subtotal: product.price * quantity });
  }

  normalized.forEach(item => { db.products.find(p => p.id === item.productId).stock -= item.quantity; });
  const sale = {
    id: `SV-${String(db.sales.length + 1).padStart(4, "0")}`,
    date: new Date().toLocaleString(),
    items: normalized.reduce((sum, x) => sum + x.quantity, 0),
    total: normalized.reduce((sum, x) => sum + x.subtotal, 0),
    payment: String(payment),
    status: "Completed",
    lineItems: normalized
  };

  db.sales.unshift(sale); writeDB(db); res.status(201).json(sale);
});

app.get("/api/stats", (_req, res) => {
  const db = readDB();
  const revenue = db.sales.reduce((sum, sale) => sum + sale.total, 0);
  res.json({
    totalProducts: db.products.length,
    todaySales: revenue,
    lowStockCount: db.products.filter(p => p.stock > 0 && p.stock <= p.minStock).length,
    outOfStockCount: db.products.filter(p => p.stock === 0).length,
    monthlyRevenue: revenue,
    topSelling: [...db.products].sort((a, b) => b.stock - a.stock).slice(0, 3),
    business: db.business
  });
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => console.log(`MunchTrack API running at http://localhost:${PORT}`));