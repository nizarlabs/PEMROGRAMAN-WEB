# Praktikum Hono.js - API Inventaris Laboratorium

Proyek ini merupakan tugas mandiri Pertemuan 09 mata kuliah Pemrograman Web. Backend dibuat menggunakan Hono.js dan Cloudflare Workers.

## Fitur

- Menampilkan seluruh inventaris laboratorium.
- Menampilkan detail inventaris berdasarkan ID.
- Menambahkan inventaris baru.
- Validasi data dan pemeriksaan ID duplikat.

## Teknologi

- Hono.js
- TypeScript
- Cloudflare Workers
- Wrangler
- REST Client for Visual Studio Code

## Struktur

```text
backend/
├── src/
│   └── index.ts
├── inventaris.http
├── package.json
├── wrangler.jsonc
└── README.md
```

## Cara menjalankan

Pastikan Node.js dan npm sudah terpasang. Dari terminal, masuk ke folder `Tugas-09/backend`, kemudian jalankan:

```bash
npm install
npm run dev
```

Server pengembangan berjalan pada `http://localhost:8787`.

## Endpoint API

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/api/inventaris` | Mengambil semua inventaris |
| GET | `/api/inventaris/:id` | Mengambil detail inventaris berdasarkan ID |
| POST | `/api/inventaris` | Menambahkan inventaris baru |

Data awal mencakup komputer, proyektor, switch, dan router.

## Pengujian

Buka file `inventaris.http` menggunakan ekstensi REST Client di VS Code. Jalankan setiap request dengan memilih **Send Request**.

Status respons yang diharapkan:
- `200 OK` untuk pengambilan data yang berhasil.
- `201 Created` untuk penambahan data.
- `400 Bad Request` untuk data yang tidak valid atau ID duplikat.
- `404 Not Found` jika ID barang tidak ditemukan.

## Catatan penyimpanan data

Data contoh disimpan dalam array di memori, bukan database permanen. Data yang ditambahkan melalui POST dapat hilang ketika Worker dimulai ulang. Integrasi database belum termasuk dalam ruang lingkup tugas Pertemuan 09.
