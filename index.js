const express = require('express');
const app = express();

const PORT = 9056;

app.use(express.json());

const products = [
  { id: 1, name: "Laptop", price: 55000 },
  { id: 2, name: "Phone", price: 25000 },
  { id: 3, name: "Headphones", price: 3000 }
];

app.get('/', (req, res) => {
  res.send(`
    <h1>My E-Commerce Store</h1>
    <ul>
      ${products.map(p => `<li>${p.name} - ₹${p.price}</li>`).join("")}
    </ul>
  `);
});

app.get('/api/products', (req, res) => {
  res.json(products);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

