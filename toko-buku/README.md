# 📚 Toko Buku - Aplikasi Jual Beli Buku Online

Aplikasi toko buku modern yang dibangun dengan React, Vite, dan Tailwind CSS.

## ✨ Fitur

- 🏠 **Katalog Buku** - Tampilan grid buku dengan gambar, judul, penulis, dan harga
- 🔍 **Pencarian & Filter** - Cari buku berdasarkan judul/penulis dan filter berdasarkan kategori
- 📖 **Detail Buku** - Halaman detail lengkap untuk setiap buku
- 🛒 **Keranjang Belanja** - Tambah, kurang, dan hapus item dari keranjang
- 💳 **Checkout** - Form pembelian dengan informasi pengiriman dan metode pembayaran
- 💾 **Local Storage** - Keranjang tersimpan otomatis di browser
- 📱 **Responsive Design** - Tampilan optimal di desktop, tablet, dan mobile

## 🚀 Cara Menjalankan

### Instalasi

```bash
cd toko-buku
npm install
```

### Development

```bash
npm run dev
```

Aplikasi akan berjalan di `http://localhost:5173`

### Build Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 🛠️ Teknologi yang Digunakan

- **React 18** - Library UI
- **Vite** - Build tool yang cepat
- **React Router DOM** - Routing
- **Tailwind CSS** - Styling
- **Context API** - State management

## 📁 Struktur Folder

```
toko-buku/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── BookCard.jsx
│   ├── context/
│   │   └── CartContext.jsx
│   ├── data/
│   │   └── books.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── BookDetail.jsx
│   │   ├── Cart.jsx
│   │   └── Checkout.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
├── index.html
└── package.json
```

## 📝 Fitur Detail

### Halaman Beranda
- Grid katalog buku dengan card yang menarik
- Search bar untuk mencari buku
- Filter kategori (Fiksi, Non-Fiksi, Self-Help, Bisnis, Biografi)
- Tombol quick add to cart

### Halaman Detail Buku
- Gambar buku besar
- Informasi lengkap (judul, penulis, harga, deskripsi, stok)
- Tombol "Tambah ke Keranjang" dan "Beli Sekarang"

### Halaman Keranjang
- Daftar semua item di keranjang
- Kontrol quantity (+/-)
- Hapus item
- Ringkasan total belanja
- Tombol checkout

### Halaman Checkout
- Form informasi pengiriman lengkap
- Pilihan metode pembayaran
- Ringkasan pesanan
- Konfirmasi pesanan

## 🎨 Design

Aplikasi menggunakan design modern dengan:
- Gradient backgrounds (blue to purple)
- Smooth transitions dan hover effects
- Card-based layout
- Responsive grid system
- Clean typography

## 📦 Data Buku

Aplikasi dilengkapi dengan 12 buku dummy dari berbagai kategori:
- Fiksi Indonesia (Laskar Pelangi, Bumi Manusia, dll)
- Self-Help (Atomic Habits, Filosofi Teras, dll)
- Bisnis (The Psychology of Money, Rich Dad Poor Dad)
- Non-Fiksi (Sapiens)
- Biografi (Educated)

## 🔄 State Management

Menggunakan React Context API untuk:
- Mengelola state keranjang belanja
- Menyimpan ke localStorage
- Fungsi: addToCart, removeFromCart, updateQuantity, clearCart, getCartTotal, getCartCount

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🌟 Pengembangan Selanjutnya

Fitur yang bisa ditambahkan:
- Integrasi dengan backend API
- Autentikasi user
- Wishlist
- Review dan rating buku
- Riwayat pembelian
- Payment gateway integration
- Admin dashboard

## 📄 License

MIT License - Bebas digunakan untuk pembelajaran dan pengembangan.
