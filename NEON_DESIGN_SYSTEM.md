# 🎨 Neon/Cyber Design System

Dokumentasi lengkap untuk styling dan komponen Neon/Cyber yang digunakan di GiorBaliTour.

## 🌈 Color Palette

### Neon Colors
```
Cyan:    #00FFFF - Warna utama, paling banyak digunakan
Pink:    #FF006E - Warna sekunder, untuk aksen
Purple:  #B200FF - Warna tersier
Green:   #00FF41 - Untuk elemen positif/success
Blue:    #0080FF - Untuk info/secondary actions
Yellow:  #FFFF00 - Untuk warning
Orange:  #FF6B00 - Untuk attention
Red:     #FF0000 - Untuk error
```

### Cyber Background Colors
```
Dark:      #0A0E27 - Background utama
Darker:    #050812 - Background lebih gelap
Darkest:   #000000 - Black murni untuk borders/shadows
Gray:      #1a1f3a - Gray untuk secondary elements
LightGray: #2d3561 - Gray lebih terang
```

## 🎯 Component Styles

### 1. Neon Text (neon-text)
Teks dengan glow effect cyan yang menyala

```html
<h1 class="neon-text">Glowing Text</h1>
```

**CSS:**
- Color: #00FFFF
- Text-shadow: Multiple layers dengan blur

### 2. Neon Box (neon-box, neon-box-pink, neon-box-purple)
Box dengan border neon dan inner glow

```html
<div class="neon-box">Content</div>
<div class="neon-box-pink">Content</div>
<div class="neon-box-purple">Content</div>
```

**Features:**
- Border dengan warna neon
- Inner glow effect
- Gradient shine effect
- Hover state dengan peningkatan glow

### 3. Buttons (btn-neon, btn-neon-pink)
Tombol dengan neon styling dan hover effects

```html
<button class="btn-neon">Click Me</button>
<button class="btn-neon-pink">Click Me</button>
```

**Features:**
- Border neon dengan text matching
- Background semi-transparent
- Shine animation on hover
- Box-shadow glow effect

### 4. Input Fields
Input dengan neon borders dan focus effects

```html
<input type="text" placeholder="Enter text" class="border-2 border-neon-cyan focus:border-neon-pink" />
```

## 🎬 Animations

### 1. Neon Glow
Text berkedip dengan glow effect

```css
animation: neon-glow 2s ease-in-out infinite;
```

### 2. Pulse Glow
Efek pulse untuk elements

```css
animation: pulse-glow 3s ease-in-out infinite;
```

### 3. Scan Line
Efek scanline seperti CRT monitor

```css
animation: scan-line 8s linear infinite;
```

## 🔌 Shadow/Glow Effects

### Text Shadows
- `text-shadow` dengan multiple layers untuk efek 3D neon

### Box Shadows
```
shadow-neon-cyan
shadow-neon-pink
shadow-neon-purple
shadow-neon-green
shadow-neon-blue

shadow-glow-cyan (untuk glow yang lebih subtle)
shadow-glow-pink
```

## 🖼️ Utility Classes

### Text Colors
```
text-neon-cyan
text-neon-pink
text-neon-purple
text-neon-green
text-neon-blue
```

### Background Colors
```
bg-cyber
bg-cyber-dark
bg-cyber-darker
bg-cyber-gray
```

### Border Colors
```
border-neon-cyan
border-neon-pink
border-neon-purple
border-neon-green
border-neon-blue
```

## 📦 Preset Combinations

Gunakan preset dari `lib/neon-styles.ts`:

### Button Presets
```typescript
neonPresets.buttonPrimary    // Cyan button dengan glow
neonPresets.buttonSecondary  // Pink button dengan glow
```

### Card Presets
```typescript
neonPresets.cardCyan     // Box cyan dengan hover effect
neonPresets.cardPink     // Box pink dengan hover effect
neonPresets.cardPurple   // Box purple dengan hover effect
```

### Heading Presets
```typescript
neonPresets.heading1  // H1 dengan neon-text
neonPresets.heading2  // H2 bold white
neonPresets.heading3  // H3 bold white
```

## 🎨 Contoh Implementasi

### Hero Section
```tsx
<div className="neon-text text-5xl">
  JELAJAHI BALI
</div>
<p className="text-neon-pink">Dengan Gaya</p>
```

### Feature Card
```tsx
<div className="neon-box p-8 hover:shadow-neon-cyan transition-all">
  <div className="text-4xl mb-4">⚡</div>
  <h3 className="text-xl font-bold text-neon-cyan">Title</h3>
  <p className="text-gray-300">Description</p>
</div>
```

### Button with Icon
```tsx
<button className="btn-neon flex items-center gap-2">
  <span>🚗</span>
  <span>Pesan Sekarang</span>
</button>
```

## 🌍 Dark Mode & RTL Support

### Dark Mode
Entire app menggunakan dark background dengan neon accents. Tidak ada light mode untuk mempertahankan neon aesthetic.

### RTL Support (Arabic)
Untuk bahasa Arab, HTML tag akan memiliki `dir="rtl"` attribute secara otomatis oleh next-intl.

Tailwind configuration sudah support RTL dengan modifier:
```css
/* Untuk RTL support */
[dir="rtl"] .ml-4 { margin-right: 1rem; margin-left: 0; }
```

## 💡 Tips Penggunaan

1. **Consistency:** Gunakan Cyan sebagai warna utama, Pink untuk aksen
2. **Hierarchy:** Gunakan ukuran font dan glow intensity untuk menunjukkan hierarchy
3. **Contrast:** Selalu pastikan sufficient contrast antara text dan background
4. **Animation:** Jangan overuse animation, gunakan untuk call-to-action
5. **Performance:** Box-shadow dengan glow banyak dapat berdampak pada performance

## 🔧 Customization

Untuk mengubah warna atau styling, edit:
1. `tailwind.config.ts` - Main color definitions
2. `app/globals.css` - Global styles dan animations
3. `lib/neon-styles.ts` - Utility classes dan presets

## 📱 Responsive Design

Semua styling responsif dengan Tailwind breakpoints:
- `sm:` - 640px
- `md:` - 768px
- `lg:` - 1024px
- `xl:` - 1280px
- `2xl:` - 1536px

Gunakan prefix untuk responsive styling:
```html
<div class="text-2xl md:text-3xl lg:text-4xl">
  Responsive Text
</div>
```

---

Untuk pertanyaan atau modifikasi, lihat `tailwind.config.ts` dan `app/globals.css`.
