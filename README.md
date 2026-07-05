# Jadwal Kuliah App

Aplikasi React Native (Expo) untuk menampilkan jadwal perkuliahan mahasiswa,
dibuat untuk memenuhi tugas praktikum **Handling Lists & Data Rendering**.

Seluruh data bersumber dari array statis (hardcode) di `data/data.js`.

## Fitur

1. **Ringkasan Mata Kuliah** — menampilkan seluruh mata kuliah semester ini
   menggunakan `.map()` pada array statis.
2. **Daftar Pertemuan** — menampilkan minimal 10 pertemuan (di project ini: 20)
   menggunakan `FlatList` dengan `keyExtractor`, `ItemSeparatorComponent`,
   `ListHeaderComponent`, dan `ListEmptyComponent`.
3. **Jadwal per Hari** — menampilkan jadwal dikelompokkan per hari menggunakan
   `SectionList`, dengan header hari yang dibuat kontras (background gelap)
   agar mudah dibedakan dari item biasa.

## Struktur Folder

```
JadwalKuliahApp/
├── App.js
├── app.json
├── babel.config.js
├── package.json
├── components/
│   └── Card.js
├── data/
│   └── data.js
└── screens/
    ├── RingkasanMatkul.js
    ├── DaftarPertemuan.js
    └── JadwalMingguan.js
```

## Cara Menjalankan

1. Pastikan sudah terinstall Node.js dan Expo:
   ```bash
   npm install -g expo-cli
   ```
2. Install dependencies project:
   ```bash
   npm install
   ```
3. Jalankan project:
   ```bash
   npx expo start
   ```
4. Scan QR code yang muncul menggunakan aplikasi **Expo Go** di HP,
   atau tekan `a` untuk membuka di Android emulator / `i` untuk iOS simulator.

## Teknologi

- React Native (Expo SDK 51)
- React Hooks (`useState`)
- `.map()`, `FlatList`, `SectionList`
