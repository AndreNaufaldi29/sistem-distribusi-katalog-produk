# Prototipe Katalog Produk (Tugas Pertemuan 11 - Sistem Terdistribusi)

## Teknologi yang Digunakan
- **Backend:** Node.js, Express.js, CORS
- **Penyimpanan Data:** File JSON lokal (`backend/data/products.json`)
- **Frontend:** HTML5, CSS3 (Responsif Desktop & Ponsel), Vanilla JavaScript (`fetch` API)

## Alur Komponen
- **Klien:** Halaman web responsif (`frontend/index.html`) yang dibuka melalui browser desktop maupun mode ponsel untuk mengirim HTTP request dan menampilkan data.
- **API:** Server Express (`backend/server.js`) yang menyediakan endpoint `GET /products` dan `GET /products/:id` dalam format JSON.
- **Penyimpanan Data:** File `backend/data/products.json` yang menyimpan data produk (`id`, `nama`, `harga`, `stok`).

## Cara Menjalankan
1. Masuk ke folder backend:
   ```bash
   cd backend
   ```
2. Instal dependensi:
   ```bash
   npm install
   ```
3. Jalankan server:
   ```bash
   npm start
   ```
   Server berjalan di `http://localhost:3000`.
4. Buka `frontend/index.html` di browser (atau gunakan Live Server di VS Code).

## Tabel Hasil Pengujian
| Skenario | Hasil yang Diharapkan | Hasil Aktual / Bukti |
| :--- | :--- | :--- |
| GET daftar produk | Tiga produk tampil | Berhasil, 3 produk tampil pada layar desktop dan ponsel |
| GET ID tidak tersedia | Pesan produk tidak ditemukan (404) | Berhasil, tampil pesan "404 Not Found: Produk dengan ID 99 tidak ditemukan." |
| Backend dihentikan | Pesan gangguan koneksi | Berhasil, tampil pesan "Gangguan koneksi: Tidak dapat menghubungi server backend API." |
| Stok diubah | Nilai baru tampil pada kedua ukuran layar | Berhasil, perubahan stok di `products.json` langsung muncul setelah reload |
