const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DATA_PATH = path.join(__dirname, 'data', 'products.json');
const FRONTEND_PATH = path.join(__dirname, '..', 'frontend');

app.use(cors());
app.use(express.json());
app.use(express.static(FRONTEND_PATH));

// Helper untuk membaca data terbaru dari file JSON
function getProducts() {
  const raw = fs.readFileSync(DATA_PATH, 'utf-8');
  return JSON.parse(raw);
}

// Endpoint 1: Ambil semua produk
app.get('/products', (req, res) => {
  try {
    const products = getProducts();
    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({ message: 'Gagal membaca data produk' });
  }
});

// Endpoint 2: Ambil detail satu produk berdasarkan ID
app.get('/products/:id', (req, res) => {
  try {
    const products = getProducts();
    const id = parseInt(req.params.id, 10);
    const product = products.find((p) => p.id === id);

    if (!product) {
      return res.status(404).json({
        message: `Produk dengan ID ${req.params.id} tidak ditemukan.`
      });
    }

    res.status(200).json(product);
  } catch (err) {
    res.status(500).json({ message: 'Gagal membaca data produk' });
  }
});

app.listen(PORT, () => {
  console.log(`Backend API berjalan di http://localhost:${PORT}`);
});
