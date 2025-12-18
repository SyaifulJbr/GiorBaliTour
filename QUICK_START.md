# 🚀 Quick Start Guide - GiorBaliTour

**Mulai dari Langkah 0 dengan Styling Neon/Cyber!**

---

## ⚡ Quick Setup (5 menit)

### 1️⃣ Install Dependencies
```bash
npm install
```

### 2️⃣ Setup Environment
```bash
cp .env.example .env.local
```

### 3️⃣ Generate Database (Optional)
```bash
npm run db:generate
```

### 4️⃣ Run Development Server
```bash
npm run dev
```

Buka browser di `http://localhost:3000` 🎉

---

## 🌐 Akses Aplikasi

- **Default (Indonesia):** `http://localhost:3000`
- **English:** `http://localhost:3000/en`
- **Chinese:** `http://localhost:3000/zh`
- **Korean:** `http://localhost:3000/ko`
- **Arabic (RTL):** `http://localhost:3000/ar`
- **Turkish:** `http://localhost:3000/tr`
- **Russian:** `http://localhost:3000/ru`
- **Portuguese:** `http://localhost:3000/pt`

---

## 🎨 Styling Features

Aplikasi sudah memiliki styling **Neon/Cyber** yang siap pakai:

- ✨ Glow text effects
- 🌟 Neon borders
- ⚡ Animated buttons
- 🎬 Scanline effects
- 📱 Fully responsive

**Contoh penggunaan di komponen:**
```tsx
<h1 className="neon-text">Glowing Title</h1>
<button className="btn-neon">Click Me</button>
<div className="neon-box p-8">Card Content</div>
```

Lihat `NEON_DESIGN_SYSTEM.md` untuk dokumentasi lengkap.

---

## 📦 Build untuk Production

```bash
npm run build
npm start
```

---

## 📚 Dokumentasi

- **Setup:** [SETUP_GUIDE.md](./SETUP_GUIDE.md)
- **Styling:** [NEON_DESIGN_SYSTEM.md](./NEON_DESIGN_SYSTEM.md)
- **Completion:** [STEP_0_COMPLETION.md](./STEP_0_COMPLETION.md)

---

## 🎯 Apa yang Ada

✅ Next.js 18 dengan App Router
✅ TypeScript ready
✅ Tailwind CSS dengan Neon/Cyber theme
✅ Database schema (Drizzle ORM)
✅ Auth.js setup
✅ 8 bahasa (next-intl)
✅ Responsive landing page
✅ Language switcher
✅ RTL support (Arabic)

---

## 💾 Available Scripts

```bash
npm run dev          # Development server
npm run build        # Build untuk production
npm start            # Start production server
npm run lint         # Run ESLint
npm run db:generate  # Generate database schema
npm run db:migrate   # Migrate database
npm run db:seed      # Seed database dengan data
```

---

## 🎨 Customize Styling

1. Edit `tailwind.config.ts` untuk mengubah color palette
2. Edit `app/globals.css` untuk mengubah global styles
3. Edit `lib/neon-styles.ts` untuk mengubah utility classes

---

## 📥 Download Images

```bash
chmod +x scripts/download-images.sh
./scripts/download-images.sh
```

---

## ❓ Butuh Bantuan?

1. Baca dokumentasi di folder README files
2. Lihat kode di `app/[locale]/page.tsx` untuk contoh
3. Check `tailwind.config.ts` untuk color definitions

---

**Happy Coding! 🚀✨**

Selamat datang ke GiorBaliTour dengan Neon/Cyber Design!
