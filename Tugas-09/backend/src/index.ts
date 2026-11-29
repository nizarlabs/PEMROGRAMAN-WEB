import { Hono } from 'hono'

type BarangInventaris = {
  id: string
  nama: string
  kategori: string
  jumlah: number
  kondisi: string
  lokasi: string
}

const app = new Hono()

// Data awal inventaris laboratorium (sementara disimpan di memori).
const dataInventaris: BarangInventaris[] = [
  {
    id: 'INV001',
    nama: 'Komputer Lenovo',
    kategori: 'Komputer',
    jumlah: 20,
    kondisi: 'Baik',
    lokasi: 'Laboratorium Komputer',
  },
  {
    id: 'INV002',
    nama: 'Proyektor Epson',
    kategori: 'Proyektor',
    jumlah: 3,
    kondisi: 'Baik',
    lokasi: 'Ruang Kelas',
  },
  {
    id: 'INV003',
    nama: 'Switch TP-Link 24 Port',
    kategori: 'Switch',
    jumlah: 5,
    kondisi: 'Baik',
    lokasi: 'Ruang Server',
  },
  {
    id: 'INV004',
    nama: 'Router MikroTik',
    kategori: 'Router',
    jumlah: 2,
    kondisi: 'Baik',
    lokasi: 'Ruang Server',
  },
]

// Endpoint utama untuk memastikan server berjalan.
app.get('/', (c) => {
  return c.json({
    pesan: 'API Inventaris Laboratorium dengan Hono.js berjalan.',
    endpoint: [
      'GET /api/inventaris',
      'GET /api/inventaris/:id',
      'POST /api/inventaris',
    ],
  })
})

// 1. GET: Mengambil seluruh data inventaris.
app.get('/api/inventaris', (c) => {
  return c.json({
    sukses: true,
    total: dataInventaris.length,
    data: dataInventaris,
  })
})

// 2. GET: Mengambil satu barang berdasarkan ID.
app.get('/api/inventaris/:id', (c) => {
  const id = c.req.param('id')
  const barang = dataInventaris.find((item) => item.id === id)

  if (!barang) {
    return c.json(
      {
        sukses: false,
        pesan: `Barang dengan ID ${id} tidak ditemukan.`,
      },
      404
    )
  }

  return c.json({
    sukses: true,
    data: barang,
  })
})

// 3. POST: Menambahkan barang inventaris baru.
app.post('/api/inventaris', async (c) => {
  let body: unknown

  try {
    body = await c.req.json()
  } catch {
    return c.json(
      {
        sukses: false,
        pesan: 'Format JSON tidak valid.',
      },
      400
    )
  }

  if (typeof body !== 'object' || body === null) {
    return c.json(
      {
        sukses: false,
        pesan: 'Body request harus berupa objek JSON.',
      },
      400
    )
  }

  const input = body as Record<string, unknown>
  const { id, nama, kategori, jumlah, kondisi, lokasi } = input

  // Memastikan semua kolom wajib terisi dan tipe datanya benar.
  if (
    typeof id !== 'string' || id.trim() === '' ||
    typeof nama !== 'string' || nama.trim() === '' ||
    typeof kategori !== 'string' || kategori.trim() === '' ||
    typeof jumlah !== 'number' || !Number.isInteger(jumlah) || jumlah < 0 ||
    typeof kondisi !== 'string' || kondisi.trim() === '' ||
    typeof lokasi !== 'string' || lokasi.trim() === ''
  ) {
    return c.json(
      {
        sukses: false,
        pesan: 'Data belum valid. Isi id, nama, kategori, jumlah (bilangan bulat minimal 0), kondisi, dan lokasi dengan benar.',
      },
      400
    )
  }

  const idBersih = id.trim()
  const sudahAda = dataInventaris.some((item) => item.id === idBersih)

  if (sudahAda) {
    return c.json(
      {
        sukses: false,
        pesan: `ID ${idBersih} sudah digunakan. Gunakan ID lain.`,
      },
      400
    )
  }

  const barangBaru: BarangInventaris = {
    id: idBersih,
    nama: nama.trim(),
    kategori: kategori.trim(),
    jumlah,
    kondisi: kondisi.trim(),
    lokasi: lokasi.trim(),
  }

  dataInventaris.push(barangBaru)

  return c.json(
    {
      sukses: true,
      pesan: 'Barang inventaris berhasil ditambahkan.',
      data: barangBaru,
    },
    201
  )
})

export default app
