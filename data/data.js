// ============================================================
// DATA STATIS (HARDCODE) — Sumber data untuk seluruh aplikasi
// Sesuai ketentuan tugas: seluruh data tidak boleh dari API/DB,
// melainkan array statis yang didefinisikan langsung di project.
// ============================================================

// -----------------------------
// A. Data untuk Halaman Ringkasan Mata Kuliah (.map())
// -----------------------------
export const daftarMatkul = [
  {
    id: 'MK-001',
    nama: 'Pemrograman Mobile',
    kode: 'IF-401',
    sks: 3,
    dosen: 'Dr. Ahmad Fauzi',
  },
  {
    id: 'MK-002',
    nama: 'Basis Data Lanjut',
    kode: 'IF-312',
    sks: 3,
    dosen: 'Dr. Sari Dewi',
  },
  {
    id: 'MK-003',
    nama: 'Kecerdasan Buatan',
    kode: 'IF-405',
    sks: 3,
    dosen: 'Dr. Rizal Hakim',
  },
  {
    id: 'MK-004',
    nama: 'Jaringan Komputer',
    kode: 'IF-308',
    sks: 2,
    dosen: 'Dr. Putri Indah',
  },
  {
    id: 'MK-005',
    nama: 'Rekayasa Perangkat Lunak',
    kode: 'IF-402',
    sks: 3,
    dosen: 'Dr. Hendra Putra',
  },
];

// -----------------------------
// B. Data untuk Halaman Daftar Pertemuan (FlatList)
// Minimal 10 item — di sini disediakan 20 pertemuan (4 pertemuan x 5 matkul)
// -----------------------------
export const daftarPertemuan = [
  { id: 'PT-001', matkul: 'Pemrograman Mobile', pertemuanKe: 1, topik: 'Pengenalan React Native', tanggal: '4 Sep 2025' },
  { id: 'PT-002', matkul: 'Pemrograman Mobile', pertemuanKe: 2, topik: 'Komponen & Props', tanggal: '11 Sep 2025' },
  { id: 'PT-003', matkul: 'Pemrograman Mobile', pertemuanKe: 3, topik: 'State & useState Hook', tanggal: '18 Sep 2025' },
  { id: 'PT-004', matkul: 'Pemrograman Mobile', pertemuanKe: 4, topik: 'Handling Lists & Data Rendering', tanggal: '25 Sep 2025' },

  { id: 'PT-005', matkul: 'Basis Data Lanjut', pertemuanKe: 1, topik: 'Review SQL Dasar', tanggal: '5 Sep 2025' },
  { id: 'PT-006', matkul: 'Basis Data Lanjut', pertemuanKe: 2, topik: 'Normalisasi Database', tanggal: '12 Sep 2025' },
  { id: 'PT-007', matkul: 'Basis Data Lanjut', pertemuanKe: 3, topik: 'Query Kompleks & Join', tanggal: '19 Sep 2025' },
  { id: 'PT-008', matkul: 'Basis Data Lanjut', pertemuanKe: 4, topik: 'Indexing & Optimasi', tanggal: '26 Sep 2025' },

  { id: 'PT-009', matkul: 'Kecerdasan Buatan', pertemuanKe: 1, topik: 'Intro AI & Machine Learning', tanggal: '6 Sep 2025' },
  { id: 'PT-010', matkul: 'Kecerdasan Buatan', pertemuanKe: 2, topik: 'Algoritma Pencarian', tanggal: '13 Sep 2025' },
  { id: 'PT-011', matkul: 'Kecerdasan Buatan', pertemuanKe: 3, topik: 'Logika Fuzzy', tanggal: '20 Sep 2025' },
  { id: 'PT-012', matkul: 'Kecerdasan Buatan', pertemuanKe: 4, topik: 'Jaringan Saraf Tiruan', tanggal: '27 Sep 2025' },

  { id: 'PT-013', matkul: 'Jaringan Komputer', pertemuanKe: 1, topik: 'Model OSI & TCP/IP', tanggal: '3 Sep 2025' },
  { id: 'PT-014', matkul: 'Jaringan Komputer', pertemuanKe: 2, topik: 'Subnetting & IP Addressing', tanggal: '10 Sep 2025' },
  { id: 'PT-015', matkul: 'Jaringan Komputer', pertemuanKe: 3, topik: 'Routing & Switching Dasar', tanggal: '17 Sep 2025' },
  { id: 'PT-016', matkul: 'Jaringan Komputer', pertemuanKe: 4, topik: 'Konfigurasi VLAN', tanggal: '24 Sep 2025' },

  { id: 'PT-017', matkul: 'Rekayasa Perangkat Lunak', pertemuanKe: 1, topik: 'Model Proses Perangkat Lunak', tanggal: '2 Sep 2025' },
  { id: 'PT-018', matkul: 'Rekayasa Perangkat Lunak', pertemuanKe: 2, topik: 'Analisis Kebutuhan', tanggal: '9 Sep 2025' },
  { id: 'PT-019', matkul: 'Rekayasa Perangkat Lunak', pertemuanKe: 3, topik: 'Perancangan Sistem (UML)', tanggal: '16 Sep 2025' },
  { id: 'PT-020', matkul: 'Rekayasa Perangkat Lunak', pertemuanKe: 4, topik: 'Testing & Quality Assurance', tanggal: '23 Sep 2025' },
];

// -----------------------------
// C. Data untuk Halaman Jadwal per Hari (SectionList)
// Format sesuai kebutuhan SectionList: [{ title, data: [...] }]
// -----------------------------
export const jadwalMingguan = [
  {
    title: 'Senin',
    data: [
      { id: 'JD-001', matkul: 'Pemrograman Mobile', ruangan: 'Ruang A201', jam: '08.00 – 10.30' },
      { id: 'JD-002', matkul: 'Kecerdasan Buatan', ruangan: 'Ruang B102', jam: '13.00 – 15.30' },
    ],
  },
  {
    title: 'Selasa',
    data: [
      { id: 'JD-003', matkul: 'Basis Data Lanjut', ruangan: 'Ruang C301', jam: '09.00 – 11.30' },
      { id: 'JD-004', matkul: 'Jaringan Komputer', ruangan: 'Lab Jaringan', jam: '13.00 – 14.40' },
    ],
  },
  {
    title: 'Rabu',
    data: [
      { id: 'JD-005', matkul: 'Rekayasa Perangkat Lunak', ruangan: 'Ruang A301', jam: '10.00 – 12.30' },
    ],
  },
];
