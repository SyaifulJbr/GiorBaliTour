import { v4 as uuid } from "uuid";

// This file would be used to seed the database with initial data
// For now, it's a template that will be implemented later

const reviews = [
  {
    id: uuid(),
    carId: null, // Will be set after admin adds cars
    userId: null,
    userName: "Budi Santoso",
    comment: "Perjalanan yang sangat menyenangkan! Sopirnya ramah dan profesional. Mobil nyaman dan terawat. Saya akan pesan lagi!",
    rating: 5,
    createdAt: new Date("2024-12-10"),
  },
  {
    id: uuid(),
    carId: null,
    userId: null,
    userName: "Siti Rahma",
    comment: "Pengalaman yang luar biasa! Harga terjangkau dan layanan memuaskan. Recommended!",
    rating: 5,
    createdAt: new Date("2024-12-08"),
  },
  {
    id: uuid(),
    carId: null,
    userId: null,
    userName: "Andi Wijaya",
    comment: "Sopir sangat membantu memberikan tips wisata. Kendaraan dalam kondisi prima.",
    rating: 4,
    createdAt: new Date("2024-12-05"),
  },
  {
    id: uuid(),
    carId: null,
    userId: null,
    userName: "Nur Azizah",
    comment: "Perjalanan pertama kami di Bali menjadi berkesan. Terima kasih atas layanannya!",
    rating: 5,
    createdAt: new Date("2024-12-01"),
  },
  {
    id: uuid(),
    carId: null,
    userId: null,
    userName: "Dedi Gunawan",
    comment: "Nyaman, aman, dan tepat waktu. Tidak ada keluhan!",
    rating: 5,
    createdAt: new Date("2024-11-28"),
  },
  {
    id: uuid(),
    carId: null,
    userId: null,
    userName: "Eka Putri",
    comment: "Mobil yang kami pesan sangat nyaman untuk perjalanan 10 jam. Sopir juga sangat ramah.",
    rating: 4,
    createdAt: new Date("2024-11-25"),
  },
  {
    id: uuid(),
    carId: null,
    userId: null,
    userName: "Rahman Habibi",
    comment: "Harga transparan, tidak ada biaya tersembunyi. Sangat puas dengan layanannya!",
    rating: 5,
    createdAt: new Date("2024-11-20"),
  },
  {
    id: uuid(),
    carId: null,
    userId: null,
    userName: "Lina Marselina",
    comment: "Proses booking mudah dan cepat. Sopir berpengalaman dan berpengetahuan tentang tempat wisata.",
    rating: 5,
    createdAt: new Date("2024-11-15"),
  },
  {
    id: uuid(),
    carId: null,
    userId: null,
    userName: "Hendra Setiawan",
    comment: "Layanan terbaik yang pernah kami gunakan di Bali. Akan merekomendasikan ke teman-teman!",
    rating: 5,
    createdAt: new Date("2024-11-10"),
  },
  {
    id: uuid(),
    carId: null,
    userId: null,
    userName: "Mira Kusuma",
    comment: "Pengalaman yang positif dari awal hingga akhir. Terima kasih GiorBaliTour!",
    rating: 4,
    createdAt: new Date("2024-11-05"),
  },
];

// TODO: Implement database seeding when database is properly connected
// This would involve:
// 1. Creating database connection
// 2. Truncating existing reviews (optional)
// 3. Inserting review data
// 4. Logging success/error messages

console.log("📋 Database seeding template created!");
console.log("⚠️  Note: Actual seeding will be implemented when database is connected.");
console.log(`📊 Total reviews prepared: ${reviews.length}`);
