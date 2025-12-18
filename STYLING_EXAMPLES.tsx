// 📚 CONTOH PENGGUNAAN NEON/CYBER STYLING

// ============================================================================
// 1. TEXT STYLING
// ============================================================================

// Glowing Text (Cyan)
<h1 className="neon-text">JELAJAHI BALI</h1>

// Glowing Text (Pink)
<p className="neon-text-pink">Dengan Gaya</p>

// Regular Text
<p className="text-white">Regular white text</p>

// Colored Text
<span className="text-neon-cyan">Cyan text</span>
<span className="text-neon-pink">Pink text</span>
<span className="text-neon-purple">Purple text</span>

// ============================================================================
// 2. BOX STYLING
// ============================================================================

// Box dengan Border Cyan (most common)
<div className="neon-box p-8">
  <h3 className="text-neon-cyan">Title</h3>
  <p className="text-gray-300">Description</p>
</div>

// Box dengan Border Pink
<div className="neon-box-pink p-8">
  <h3 className="text-neon-pink">Title</h3>
</div>

// Box dengan Border Purple
<div className="neon-box-purple p-8">
  <h3 className="text-neon-purple">Title</h3>
</div>

// Box dengan Hover Effect
<div className="neon-box hover:shadow-neon-cyan transition-all">
  Content
</div>

// ============================================================================
// 3. BUTTON STYLING
// ============================================================================

// Cyan Button (Primary)
<button className="btn-neon">PESAN SEKARANG</button>

// Pink Button (Secondary)
<button className="btn-neon-pink">HUBUNGI KAMI</button>

// Button dengan Icon
<button className="btn-neon flex items-center gap-2">
  <span>🚗</span>
  <span>Pesan Sekarang</span>
</button>

// Button dengan Custom Size
<button className="btn-neon py-3 px-8 text-lg">
  Large Button
</button>

// ============================================================================
// 4. CARD/FEATURE COMPONENT
// ============================================================================

// Feature Card Cyan
<div className="neon-box p-8 hover:shadow-neon-cyan transition-all duration-300">
  <div className="text-4xl mb-4">⚡</div>
  <h3 className="text-xl font-bold text-neon-cyan mb-3">Cepat & Mudah</h3>
  <p className="text-gray-300">Proses booking hanya dalam beberapa menit.</p>
</div>

// Feature Card Pink
<div className="neon-box-pink p-8 hover:shadow-neon-pink transition-all duration-300">
  <div className="text-4xl mb-4">💰</div>
  <h3 className="text-xl font-bold text-neon-pink mb-3">Harga Terjangkau</h3>
  <p className="text-gray-300">Paket all-inclusive dengan harga kompetitif.</p>
</div>

// Feature Card Purple
<div className="neon-box-purple p-8 hover:shadow-neon-cyan transition-all duration-300">
  <div className="text-4xl mb-4">🛡️</div>
  <h3 className="text-xl font-bold text-neon-purple mb-3">Aman & Terpercaya</h3>
  <p className="text-gray-300">Sopir bersertifikat dengan asuransi lengkap.</p>
</div>

// ============================================================================
// 5. INPUT/FORM STYLING
// ============================================================================

// Input Field
<input 
  type="text" 
  placeholder="Masukkan nama"
  className="bg-cyber-gray border-2 border-neon-cyan rounded px-3 py-2 text-white focus:outline-none focus:border-neon-pink"
/>

// Text Area
<textarea
  placeholder="Tulis pesan Anda"
  className="bg-cyber-gray border-2 border-neon-cyan rounded px-3 py-2 text-white focus:outline-none focus:border-neon-pink"
/>

// Select/Dropdown
<select className="bg-cyber-gray border-2 border-neon-cyan rounded px-3 py-2 text-white">
  <option>Pilih opsi</option>
</select>

// ============================================================================
// 6. LAYOUT COMPONENTS
// ============================================================================

// Hero Section
<section className="relative z-5 pt-20 pb-32 px-4">
  <div className="max-w-7xl mx-auto">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
      {/* Content */}
    </div>
  </div>
</section>

// Feature Section with Background
<section className="relative z-5 py-20 px-4 bg-cyber-gray bg-opacity-30 border-t-2 border-b-2 border-neon-cyan">
  {/* Content */}
</section>

// CTA Section
<section className="relative z-5 py-20 px-4">
  <div className="max-w-4xl mx-auto">
    <div className="neon-box p-12 text-center space-y-6">
      <h2 className="text-3xl font-bold">
        <span className="neon-text">JUDUL PENTING</span>
      </h2>
      <p className="text-lg text-gray-300">Deskripsi</p>
      <button className="btn-neon-pink">ACTION</button>
    </div>
  </div>
</section>

// ============================================================================
// 7. DECORATIVE ELEMENTS
// ============================================================================

// Circular Badge
<div className="w-12 h-12 rounded-full bg-neon-cyan bg-opacity-20 border-2 border-neon-cyan flex items-center justify-center">
  <span className="text-neon-cyan font-bold">✓</span>
</div>

// Square Badge
<div className="w-12 h-12 rounded-lg bg-neon-pink bg-opacity-20 border-2 border-neon-pink flex items-center justify-center">
  <span className="text-neon-pink font-bold">✓</span>
</div>

// Animated Pulse Element
<div className="w-8 h-8 border-2 border-neon-pink rounded-full animate-pulse" />

// Animated Pulse with Delay
<div 
  className="w-12 h-12 border-2 border-neon-green rounded-lg animate-pulse" 
  style={{ animationDelay: "0.5s" }} 
/>

// ============================================================================
// 8. GRID BACKGROUND
// ============================================================================

// Full Page Grid Background
<div className="fixed inset-0 cyber-grid opacity-20 pointer-events-none" />

// Local Grid Area
<div className="bg-gradient-to-b from-cyber-darker to-cyber-gray cyber-grid">
  {/* Content */}
</div>

// ============================================================================
// 9. ANIMATIONS
// ============================================================================

// Neon Glow Animation
<div className="animate-neon-glow">Glowing Text</div>

// Pulse Glow Animation
<div className="animate-pulse-glow">Pulsing Element</div>

// Scan Line Animation
<div className="animate-scan-line">Scanning...</div>

// Custom Animation
<div className="animate-pulse" style={{ animationDelay: "0.5s" }}>
  Delayed Pulse
</div>

// ============================================================================
// 10. RESPONSIVE CLASSES
// ============================================================================

// Text Size Responsive
<h1 className="text-4xl md:text-5xl lg:text-6xl">Responsive Heading</h1>

// Padding Responsive
<div className="p-4 md:p-8 lg:p-12">Responsive Padding</div>

// Grid Responsive
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  {/* Items */}
</div>

// Display Responsive
<button className="hidden md:block">Show on Medium and up</button>
<button className="md:hidden">Show on Mobile only</button>

// ============================================================================
// 11. FULL COMPONENT EXAMPLE
// ============================================================================

export default function FeatureCard({ icon, title, description, color = "cyan" }) {
  const boxClass = color === "cyan" ? "neon-box" : 
                   color === "pink" ? "neon-box-pink" : 
                   "neon-box-purple";
  
  const textClass = color === "cyan" ? "text-neon-cyan" : 
                    color === "pink" ? "text-neon-pink" : 
                    "text-neon-purple";

  return (
    <div className={`${boxClass} p-6 md:p-8 hover:shadow-neon-cyan transition-all`}>
      <div className="text-3xl md:text-4xl mb-4">{icon}</div>
      <h3 className={`text-lg md:text-xl font-bold ${textClass} mb-3`}>
        {title}
      </h3>
      <p className="text-sm md:text-base text-gray-300">
        {description}
      </p>
    </div>
  );
}

// Usage:
<FeatureCard 
  icon="⚡" 
  title="Cepat & Mudah" 
  description="Proses booking hanya dalam beberapa menit."
  color="cyan"
/>

// ============================================================================
// 12. UTILITY FUNCTIONS (dari lib/neon-styles.ts)
// ============================================================================

import { neonClasses, neonPresets, cn } from "@/lib/neon-styles";

// Menggunakan neonClasses
<span className={neonClasses.text.cyan}>Cyan Text</span>
<div className={neonClasses.box.cyan}>Cyan Box</div>
<button className={neonClasses.button.pink}>Pink Button</button>

// Menggunakan neonPresets
<button className={neonPresets.buttonPrimary}>Primary Button</button>
<div className={neonPresets.cardCyan}>Card</div>
<h1 className={neonPresets.heading1}>Heading 1</h1>

// Menggunakan cn() untuk custom kombinasi
<div className={cn("p-8", "border-2", "border-neon-cyan", "hover:shadow-neon-cyan")}>
  Custom Styled Box
</div>

// ============================================================================
// TIPS DAN BEST PRACTICES
// ============================================================================

/*
1. CONSISTENCY
   - Gunakan Cyan (#00FFFF) sebagai warna utama
   - Gunakan Pink (#FF006E) untuk aksen
   - Gunakan Purple (#B200FF) untuk variasi

2. HIERARCHY
   - Heading: gunakan neon-text untuk emphasis
   - Buttons: gunakan btn-neon untuk primary actions
   - Cards: gunakan neon-box untuk content cards

3. HOVER EFFECTS
   - Selalu tambahkan hover:shadow-neon-* untuk interactivity
   - Gunakan transition-all untuk smooth animation

4. RESPONSIVE
   - Gunakan grid-cols-1 md:grid-cols-2 untuk responsive grid
   - Gunakan text-sm md:text-base untuk responsive text
   - Gunakan hidden md:block untuk responsive visibility

5. PERFORMANCE
   - Jangan overuse box-shadow (glow effects)
   - Jangan overuse animations
   - Minimize blur effects untuk performance

6. ACCESSIBILITY
   - Pastikan sufficient color contrast
   - Gunakan semantic HTML
   - Test dengan screen readers

7. CUSTOM COLORS
   - Edit tailwind.config.ts untuk mengubah warna
   - Jangan hard-code colors di JSX
   - Gunakan Tailwind utilities classes

8. ANIMATIONS
   - Gunakan untuk call-to-action
   - Jangan terlalu sering di-trigger
   - Pastikan animation tidak mengganggu UX

9. DARK MODE
   - Semua styling sudah dark mode optimized
   - Background: cyber-darker (#0A0E27)
   - Tidak ada light mode untuk neon aesthetic

10. TESTING
    - Test di mobile (320px)
    - Test di tablet (768px)
    - Test di desktop (1024px+)
    - Test hover effects
    - Test animations
*/

// ============================================================================
// LEBIH BANYAK CONTOH? LIHAT:
// ============================================================================
/*
- app/[locale]/page.tsx          (Landing page utama)
- NEON_DESIGN_SYSTEM.md          (Dokumentasi styling)
- SETUP_GUIDE.md                 (Setup & tips)
- tailwind.config.ts             (Color definitions)
- app/globals.css                (CSS styles)
*/
