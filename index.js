const express = require("express");
const app = express();

const PORT = 9055;

// Fake database
const products = [
  { id: 1, name: "Neura Laptop X", price: 55000, description: "AI-powered high performance laptop" },
  { id: 2, name: "Photon Mobile Pro", price: 25000, description: "Next-gen camera & ultra smooth UI" },
  { id: 3, name: "Echo Headphones", price: 3000, description: "Immersive noise-cancelling audio" }
];

// Home page
app.get("/", (req, res) => {
  const productCards = products.map(p => `
    <div class="card">
      <h3>${p.name}</h3>
      <p class="price">₹${p.price}</p>
      <p class="desc">${p.description}</p>
      <a href="/product/${p.id}" class="btn">View</a>
    </div>
  `).join("");

  res.send(`
<!DOCTYPE html>
<html>
<head>
  <title>Prince Store</title>
  <style>
    body {
      margin: 0;
      font-family: 'Segoe UI', sans-serif;
      background: linear-gradient(135deg, #0f2027, #203a43, #2c5364);
      color: #fff;
      min-height: 100vh;
    }
    header {
      padding: 25px;
      text-align: center;
      font-size: 32px;
      font-weight: bold;
      letter-spacing: 2px;
    }
    .container {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 25px;
      padding: 40px;
    }
    .card {
      background: rgba(255,255,255,0.08);
      backdrop-filter: blur(10px);
      border-radius: 15px;
      padding: 25px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.3);
      transition: transform 0.3s, box-shadow 0.3s;
    }
    .card:hover {
      transform: translateY(-10px);
      box-shadow: 0 20px 50px rgba(0,0,0,0.6);
    }
    .price {
      color: #00eaff;
      font-size: 20px;
      font-weight: bold;
    }
    .desc {
      opacity: 0.85;
      margin: 10px 0 20px;
    }
    .btn {
      display: inline-block;
      padding: 10px 20px;
      border-radius: 25px;
      background: linear-gradient(45deg, #00eaff, #00ffa6);
      color: #000;
      text-decoration: none;
      font-weight: bold;
      transition: 0.3s;
    }
    .btn:hover {
      background: linear-gradient(45deg, #00ffa6, #00eaff);
    }
  </style>
</head>
<body>
  <header>⚡ Prince Futuristic Store</header>
  <div class="container">
    ${productCards}
  </div>
</body>
</html>
  `);
});

// Product page
app.get("/product/:id", (req, res) => {
  const product = products.find(p => p.id == req.params.id);
  if (!product) return res.status(404).send("Product not found");

  res.send(`
<!DOCTYPE html>
<html>
<head>
  <title>${product.name}</title>
  <style>
    body {
      margin: 0;
      font-family: 'Segoe UI', sans-serif;
      background: radial-gradient(circle at top, #1f4037, #0f2027);
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
    }
    .box {
      background: rgba(255,255,255,0.08);
      backdrop-filter: blur(12px);
      padding: 40px;
      border-radius: 20px;
      width: 90%;
      max-width: 500px;
      text-align: center;
      box-shadow: 0 15px 40px rgba(0,0,0,0.5);
    }
    .price {
      color: #00eaff;
      font-size: 26px;
      margin: 15px 0;
    }
    a {
      display: inline-block;
      margin-top: 20px;
      color: #00ffa6;
      text-decoration: none;
      font-weight: bold;
    }
  </style>
</head>
<body>
  <div class="box">
    <h1>${product.name}</h1>
    <p>${product.description}</p>
    <div class="price">₹${product.price}</div>
    <a href="/">← Back to Store</a>
  </div>
</body>
</html>
  `);
});

// API
app.get("/api/products", (req, res) => {
  res.json(products);
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Futuristic E-commerce running on port ${PORT}`);
});

