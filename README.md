# Misi Antariksa API

REST API untuk mengelola data misi luar angkasa. Data disimpan di MongoDB dan bisa ditambah, dilihat, diubah, serta dihapus lewat endpoint.

## Teknologi

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv

## Cara Install

```bash
git clone https://github.com/rizky-cmd-sys/Misi-Antariksa-API.git
cd Misi-Antariksa-API
npm install
```

Buat file `.env` di root project dengan isi:

```
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/misi_antariksa
```

## Cara Menjalankan

Pastikan MongoDB sudah berjalan di komputer, lalu jalankan:

```bash
npm start
```

Jika berhasil, akan muncul pesan "MongoDB terhubung" dan "Server berjalan di port 3000". API bisa diakses di `http://localhost:3000/api/misi`.

## Endpoint

| Method | Endpoint | Fungsi | Status |
|--------|----------|--------|--------|
| POST | /api/misi | Menambah data misi | 201 |
| GET | /api/misi | Mengambil semua data misi, bisa filter dan sort | 200 |
| GET | /api/misi/:id | Mengambil satu data misi berdasarkan ID | 200, 404 |
| PUT | /api/misi/:id | Mengubah data misi berdasarkan ID | 200, 404 |
| DELETE | /api/misi/:id | Menghapus data misi berdasarkan ID | 200, 404 |

## Query Parameter

Endpoint `GET /api/misi` bisa dipakai dengan parameter berikut:

| Parameter | Contoh | Keterangan |
|-----------|--------|------------|
| status | `?status=aktif` | Filter status. Bisa lebih dari satu, dipisah koma (contoh: `aktif,selesai`) |
| agensi | `?agensi=NASA` | Filter nama agensi |
| tahunMin | `?tahunMin=1970` | Hanya menampilkan misi dengan tahun sama atau setelah nilai ini |
| sort | `?sort=-tahun` | Urutkan data: `tahun`, `-tahun` (terbaru dulu), atau `nama` |

Contoh penggunaan:

```
GET /api/misi?status=aktif&sort=-tahun
```

## Contoh Body Request (POST dan PUT)

```json
{
  "nama": "Apollo 11",
  "agensi": "NASA",
  "tahun": 1969,
  "status": "selesai",
  "tujuan": "Pendaratan manusia pertama di Bulan",
  "kru": ["Neil Armstrong", "Buzz Aldrin", "Michael Collins"]
}
```

Nilai `status` hanya boleh `aktif`, `selesai`, atau `gagal`. Field `nama`, `agensi`, dan `tahun` wajib diisi. Tahun minimal 1957.

## Struktur Folder

```
config/        koneksi ke database
controllers/   logika setiap endpoint
models/        skema data Mongoose
routes/        daftar route API
server.js      file utama untuk menjalankan server
```

## Pengujian

Semua endpoint sudah diuji menggunakan Postman. Hasil pengujian ada di folder `postman/`.