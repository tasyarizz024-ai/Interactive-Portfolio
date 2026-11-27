# ✨ Tasya Rismala • Interactive Personal Portfolio

<p align="center">
  <img src="./public/profile.jpg" alt="Tasya Rismala" width="130" style="border-radius: 50%; box-shadow: 0 10px 25px -5px rgba(249, 168, 212, 0.4);" />
</p>

<p align="center">
  <strong>Full-Stack Developer | Web Developer</strong><br />
  Mahasiswa D3 Manajemen Informatika • Politeknik Negeri Lampung
</p>

<p align="center">
  <a href="https://github.com/tasyarizz024-ai"><img src="https://img.shields.io/badge/GitHub-tasyarizz024--ai-181717?style=flat-square&logo=github" alt="GitHub"></a>
  <a href="https://www.linkedin.com/in/tasya-rismala-6414b920b/"><img src="https://img.shields.io/badge/LinkedIn-Tasya%20Rismala-0A66C2?style=flat-square&logo=linkedin" alt="LinkedIn"></a>
  <a href="mailto:tasyarizz024@gmail.com"><img src="https://img.shields.io/badge/Email-tasyarizz024%40gmail.com-EA4335?style=flat-square&logo=gmail" alt="Email"></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18.3-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React">
  <img src="https://img.shields.io/badge/Vite-5.4-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite">
  <img src="https://img.shields.io/badge/TailwindCSS-3.4-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/Three.js-0.170-black?style=flat-square&logo=three.js&logoColor=white" alt="Three.js">
  <img src="https://img.shields.io/badge/License-MIT-pink?style=flat-square" alt="License">
</p>

---

## 🌟 Tentang Proyek

Website portofolio personal interaktif milik **Tasya Rismala** yang dibangun dengan gaya **Modern Soft UI / Bento Grid**. Menghadirkan keseimbangan antara estetika visual yang manis (*soft pastel*, sudut *rounded*, dan *micro-interactions* halus) dengan arsitektur kode yang bersih, terstruktur, serta kredibel untuk melamar magang maupun kerja di industri IT.

---

## ✨ Fitur Utama

- 🎨 **Modern Soft UI & Bento Grid**: Menggabungkan aksen pastel (*Soft Pink*, *Lavender*, *Mint*) di atas latar *Warm White* dengan kontras teks Charcoal yang terjaga.
- ☁️ **3D Ambient Cloud Canvas**: Latar awan 3D interaktif yang responsif terhadap pergerakan kursor mouse menggunakan Three.js ringan (*low-RAM footprint*).
- 🌸 **Interactive Soft Cursor Glow**: Efek cahaya kursor halus yang dinamis mengikuti pergerakan pointer pengguna.
- 🪪 **Interactive 3D Tilt Profile Card**: Kartu profil bergaya ID mahasiswa interaktif dengan efek tilt 3D berbasis orientasi mouse.
- 🌊 **Smooth Scroll Reveal Animations**: Animasi transisi konten yang melayang naik secara lembut (*Apple-style cubic-bezier curve*) saat halaman digulir.
- 💼 **Showcase Proyek & Sertifikat**:
  - Filter tab tanpa reload antara **Projects** (S-LECTURA, MbiiStudio, Personal Fitness Tracker, CariMakan) dan **Certificates** (ICGSTM 2026, IBM SkillsBuild, Dicoding Academy).
  - Modal pop-up detail proyek yang memuat ringkasan, peran, teknologi, tautan GitHub, dan tombol *Live Demo*.
- 🛠️ **Skills & Tech Ecosystem**: Grid teknologi yang dikuasai terorganisir per kategori dengan logo SVG resmi dan animasi sentuh.
- 💌 **Interactive Guestbook**: Buku tamu interaktif dengan pilihan avatar vektor lucu dan penyimpanan otomatis di `localStorage`.
- ⚡ **Super Snappy & Responsive**: Performa tinggi 60 FPS dari layar ponsel hingga monitor desktop.

---

## 🚀 Tech Stack

| Kategori | Teknologi |
| :--- | :--- |
| **Frontend Framework** | [React 18](https://react.dev/) + [Vite](https://vitejs.dev/) |
| **Styling & CSS** | [Tailwind CSS](https://tailwindcss.com/) + PostCSS + Autoprefixer |
| **3D Graphics & Canvas** | [Three.js](https://threejs.org/) |
| **Iconography** | [Lucide React](https://lucide.dev/) |
| **Micro-Interactions** | [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti) |
| **Deployment** | [Vercel](https://vercel.com/) |

---

## 📂 Struktur Direktori

```text
my-portfolio/
├── public/
│   └── profile.jpg              # Foto profil resmi
├── src/
│   ├── components/
│   │   ├── About.jsx            # Cerita profil & Bento Quick Stats
│   │   ├── CursorGlow.jsx       # Efek cursor glow follower
│   │   ├── Footer.jsx           # CTA kontak & navigasi cepat
│   │   ├── Guestbook.jsx        # Buku tamu & komentar interaktif
│   │   ├── Hero.jsx             # Sapaan utama & Kartu ID 3D tilt
│   │   ├── Navbar.jsx           # Floating navigation bar
│   │   ├── PortfolioShowcase.jsx# Tabbed projects & certificates
│   │   ├── Preloader.jsx        # Minimalist monogram TR loader
│   │   ├── ProjectModal.jsx     # Pop-up dialog detail proyek
│   │   ├── Reveal.jsx           # Scroll reveal animation wrapper
│   │   ├── SkyDecorations.jsx   # Awan kustom & balon dekoratif
│   │   ├── TechStackSection.jsx # Grid keahlian & logo teknologi
│   │   └── ThreeCloudBackground.jsx # Background canvas Three.js
│   ├── data/
│   │   └── portfolioData.js     # Sumber data terpusat (projek, sertifikat, bio)
│   ├── App.jsx                  # Komponen utama
│   ├── index.css                # Styling Tailwind & custom animations
│   └── main.jsx                 # Entry point aplikasi
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## 💻 Menjalankan di Lokal (Local Development)

### 1. Prasyarat
- [Node.js](https://nodejs.org/) (versi 18 ke atas disarankan)
- [Git](https://git-scm.com/)

### 2. Kloning Repository
```bash
git clone https://github.com/tasyarizz024-ai/Interactive-Portfolio.git
cd Interactive-Portfolio
```

### 3. Instal Dependensi
```bash
npm install
```

### 4. Jalankan Dev Server
```bash
npm run dev
```
Buka browser pada `http://localhost:5173/`.

### 5. Build untuk Produksi
```bash
npm run build
```
File siap saji (*production bundle*) akan ter-generate di dalam folder `dist/`.

---

## 🌐 Panduan Deploy ke Vercel

1. Buka [vercel.com](https://vercel.com/) dan masuk menggunakan akun GitHub (**tasyarizz024-ai**).
2. Klik **Add New...** > **Project**.
3. Pilih repository **`Interactive-Portfolio`**, lalu klik **Import**.
4. Vercel akan otomatis mendeteksi konfigurasi Vite. Langsung klik **Deploy**.
5. Website portofolio aktif dan dapat diakses publik secara instan!

---

## 📬 Kontak & Terhubung

- **Nama**: Tasya Rismala
- **Pendidikan**: D3 Manajemen Informatika — Politeknik Negeri Lampung
- **Email**: [tasyarizz024@gmail.com](mailto:tasyarizz024@gmail.com)
- **GitHub**: [@tasyarizz024-ai](https://github.com/tasyarizz024-ai)
- **LinkedIn**: [linkedin.com/in/tasya-rismala-6414b920b](https://www.linkedin.com/in/tasya-rismala-6414b920b/)

---

<p align="center">
  Dibuat dengan ❤️ oleh <strong>Tasya Rismala</strong> • © 2026 All Rights Reserved.
</p>
