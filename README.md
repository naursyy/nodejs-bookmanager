# Unit Testing Dasar - Node.js

Proyek ini merupakan implementasi **Unit Testing Dasar** menggunakan **Jest** untuk sistem manajemen buku dengan JavaScript/Node.js.

## Fitur Utama
- **Tambah Buku** ke koleksi
- **Hapus Buku** dari koleksi
- **Cari Buku** berdasarkan penulis dan tahun terbit
- **Validasi Data** buku (judul, penulis, tahun)
- **Performance Test** dengan 1000 buku

## Struktur Project
```text
unit-testing-nodejs/
├── book.js
├── bookManager.js
├── jest.config.js
├── package.json
└── test/
    └── bookManager.test.js
```

## Tools dan Teknologi
- **Node.js 14+**
- **Jest** (testing framework)
- **npm** (package manager)

## Cara Menjalankan Unit Test
1. Pastikan **Node.js 14+** dan **npm** sudah terinstal.
2. Clone repository:
```bash
git clone https://github.com/naursyy/nodejs-bookmanager.git
```
3. Install dependencies:
```bash
npm install
```
4. Jalankan test:
```bash
npm test
```
5. Jalankan test dengan watch mode:
```bash
npm run test:watch
```

## Test Cases
- ✅ Tambah buku ke koleksi
- ✅ Hapus buku yang ada
- ✅ Hapus buku yang tidak ada
- ✅ Cari buku berdasarkan penulis
- ✅ Cari buku berdasarkan tahun
- ✅ Ambil semua buku
- ✅ Kosongkan koleksi
- ✅ Test dengan 1000 buku (performance)
- ✅ Test duplikasi buku

## Code Coverage
Jalankan test dengan coverage:
```bash
npm test -- --coverage
```
Laporan tersedia di `coverage/index.html`

## Catatan
- Tahun terbit harus antara **0-2100**
- Judul dan penulis **tidak boleh null atau kosong**
- Jest configuration ada di `jest.config.js`
- Test menggunakan `beforeEach()` untuk setup

---
**Politeknik Negeri Cilacap** - Modul Praktikum 1: Unit Testing Dasar
