# 🚀 GiorBaliTour - Langkah 0: Arsitektur & Setup Fondasi

Website rental mobil di Bali dengan durasi 10 jam, termasuk sopir dan bensin.

## 🛠️ Teknologi yang Digunakan

- **Frontend:** Next.js 18 dengan App Router
- **TypeScript:** Untuk type safety
- **Styling:** Tailwind CSS dengan **Neon/Cyber Theme Visual**
- **Database:** Cloudflare D1 dengan Drizzle ORM
- **Authentication:** Auth.js (NextAuth.js)
- **Internasionalisasi:** next-intl (8 bahasa)
- **Design:** Tema neon/cyber dengan efek glow dan animasi

## 📦 Instalasi Dependencies

```bash
npm install
```

## 🎨 Styling Neon/Cyber

Proyek ini menggunakan styling neon/cyber yang modern dengan:

- **Warna Neon:** Cyan (#00FFFF), Pink (#FF006E), Purple (#B200FF), Green (#00FF41), Blue (#0080FF)
- **Warna Cyber:** Dark backgrounds dengan efek grid
- **Efek Visual:** Glow effects, scanlines, animasi, dan transitions
- **Responsive:** Desain yang responsif di semua ukuran layar

Konfigurasi Tailwind CSS tersedia di `tailwind.config.ts` dengan custom colors dan shadow effects.

## 📁 Struktur Folder

```
GiorBaliTour/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Layout utama
│   ├── page.tsx           # Halaman beranda dengan styling neon/cyber
│   └── globals.css        # Global styles dengan neon/cyber theme
├── components/            # React Components
├── lib/
│   ├── auth.ts           # Konfigurasi Auth.js
│   ├── schema.ts         # Drizzle schema untuk database
│   └── i18n.ts           # Konfigurasi next-intl
├── actions/              # Server actions
├── scripts/
│   └── download-images.sh # Script untuk download gambar
├── drizzle/
│   └── seed.ts           # Database seeding
├── messages/             # File terjemahan (8 bahasa)
│   ├── en.json           # English
│   ├── id.json           # Indonesian
│   ├── zh.json           # Chinese Simplified
│   ├── ko.json           # Korean
│   ├── ar.json           # Arabic
│   ├── tr.json           # Turkish
│   ├── ru.json           # Russian
│   └── pt.json           # Portuguese
├── public/
│   └── images/           # Static images
├── tailwind.config.ts    # Tailwind CSS configuration
├── tsconfig.json         # TypeScript configuration
├── next.config.ts        # Next.js configuration
├── drizzle.config.ts     # Drizzle ORM configuration
└── package.json          # Dependencies

```

## 🌐 Database Schema

### Users
- `id` (string, uuid): Primary key
- `name` (string): Nama user
- `email` (string, unique): Email user
- `password` (string): Password terenkripsi
- `role` (enum): 'user' atau 'admin'
- `createdAt` (timestamp): Waktu pembuatan akun

### Cars
- `id` (string, uuid): Primary key
- `name` (string): Nama mobil
- `capacity` (number): Kapasitas penumpang
- `transmission` (enum): 'manual' atau 'automatic'
- `pricePerDay` (number): Harga per hari
- `imageFilename` (string): Nama file gambar
- `description` (text): Deskripsi mobil
- `createdAt` (timestamp): Waktu penambahan

### Reviews
- `id` (string, uuid): Primary key
- `carId` (string): Foreign key ke Cars
- `userId` (string, nullable): Foreign key ke Users
- `userName` (string): Nama reviewer
- `comment` (text): Komentar review
- `rating` (number): Rating 1-5
- `createdAt` (timestamp): Waktu pembuatan review

## 📝 Setup Database

### 1. Generate Database Migrations

```bash
npm run db:generate
```

### 2. Seed Database dengan Data Awal

```bash
npm run db:seed
```

## 🖼️ Download Gambar

Script untuk mengunduh gambar dari server:

```bash
chmod +x scripts/download-images.sh
./scripts/download-images.sh
```

Gambar akan disimpan di:
- `public/images/hero/`
- `public/images/about/`
- `public/images/cars/`

## 🌍 Internasionalisasi (8 Bahasa)

Tersedia 8 bahasa:
1. **English** (`en`)
2. **Indonesian** (`id`)
3. **Chinese Simplified** (`zh`)
4. **Korean** (`ko`)
5. **Arabic** (`ar`) - dengan RTL support
6. **Turkish** (`tr`)
7. **Russian** (`ru`)
8. **Portuguese** (`pt`)

File terjemahan tersimpan di folder `messages/` dengan format JSON.

## 🔐 Keamanan

**PENTING:** Semua pengecekan role (user/admin) HARUS dilakukan 100% di sisi server:
- Gunakan Server Components
- Gunakan API Routes dengan server-side validation
- Jangan pernah kirim data role ke client
- Validasi semua aksi admin di server

## 🚀 Menjalankan Aplikasi

Development:
```bash
npm run dev
```

Production:
```bash
npm run build
npm start
```

Aplikasi akan berjalan di `http://localhost:3000`

## ✨ Fitur Neon/Cyber Theme

- **Glow Effects:** Text dan box dengan efek cahaya neon
- **Scanlines:** Efek scanline animasi seperti CRT
- **Gradient Backgrounds:** Background dengan gradien cyan
- **Button Animations:** Button dengan efek glow pada hover
- **Grid Background:** Pattern grid cyber di background
- **Responsive Design:** Semua elemen responsif

## 📋 Checklist Langkah 0

- ✅ Setup proyek Next.js 18 dengan App Router
- ✅ Konfigurasi TypeScript
- ✅ Setup Tailwind CSS dengan tema neon/cyber
- ✅ Konfigurasi Drizzle ORM dengan SQLite
- ✅ Setup Auth.js (NextAuth)
- ✅ Konfigurasi next-intl untuk 8 bahasa
- ✅ Buat schema database
- ✅ Buat halaman beranda dengan styling neon/cyber
- ✅ Siapkan struktur folder
- ✅ Buat script untuk download gambar

## 🎯 Langkah Selanjutnya

- **Langkah 0.5:** Download gambar otomatis
- **Langkah 1:** Design database & seeding data
- **Langkah 2:** Setup internasionalisasi lengkap dengan UI

## 📄 License

MIT

---

Dibuat dengan ❤️ dan ✨ Neon/Cyber vibes untuk GiorBaliTour
