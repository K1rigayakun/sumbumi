<p align="center">
  <img src="public/favicon.png" alt="SumBumi" width="80" height="80" />
</p>

<h1 align="center">SumBumi</h1>

<p align="center">
  Platform visualisasi data lingkungan Sumatera Utara.<br/>
  Berbasis data resmi. Transparan. Open source.
</p>

<p align="center">
  <a href="https://sumbumi.vercel.app">Live Demo</a> ·
  <a href="#tech-stack">Tech Stack</a> ·
  <a href="#fitur">Fitur</a> ·
  <a href="#getting-started">Getting Started</a>
</p>

---

## Tentang

**SumBumi** menyajikan data lingkungan Sumatera Utara dalam format yang mudah dipahami. Semua angka bersumber dari lembaga resmi seperti Kementerian LHK, Auriga, BPS, BMKG, dan IQAir.

Tiga isu utama yang diangkat:

| Isu | Data | Sumber |
|-----|------|--------|
| **Sampah** | 2.000 ton/hari di Medan | Dinas Kebersihan Medan 2024 |
| **Polusi Udara** | AQI pernah mencapai 184 | IQAir / BMKG 2023 |
| **Deforestasi** | 99 ha hutan hilang/hari | Auriga / Mongabay 2025 |

## Fitur

- **3D Earth Globe** — Globe interaktif Three.js dengan titik lokasi isu
- **Scroll-driven Themes** — Transisi warna otomatis per section (hijau → abu → kuning → merah)
- **Data Visualization** — Bar chart, AQI gauge, trend chart via Recharts
- **Wildlife Cards** — Foto satwa endemik Sumatera yang terancam, dengan kredit sumber
- **Counter Animations** — Angka statistik yang count-up saat masuk viewport
- **Particle Background** — Canvas particle system sebagai backdrop
- **GSAP Animations** — ScrollTrigger untuk reveal animations
- **Dark/Light Mode** — Responsive theme toggle
- **Lazy Loading** — Dynamic imports untuk below-fold sections dan 3D components
- **SEO Ready** — Open Graph, Twitter Card, meta tags, canonical URL
- **Responsive** — Mobile-first, tested di semua viewport

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | [Next.js 16](https://nextjs.org) (App Router, Turbopack) |
| 3D | [Three.js](https://threejs.org) + [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber) |
| Animation | [GSAP](https://gsap.com) + ScrollTrigger |
| Charts | [Recharts](https://recharts.org) |
| Icons | [Lucide React](https://lucide.dev) |
| Fonts | Plus Jakarta Sans, Inter, JetBrains Mono (via `next/font`) |
| Styling | CSS Modules + CSS Custom Properties |
| Deployment | [Vercel](https://vercel.com) |

## Struktur Project

```
sumbumi/
├── app/
│   ├── components/       # UI components (Hero, Navbar, sections, etc.)
│   ├── data/
│   │   └── environmentData.js   # Single source of truth untuk semua data
│   ├── lib/
│   │   └── hooks.js      # Custom hooks (useInView, useCountUp, useThemeTransition)
│   ├── globals.css        # Design system & CSS variables
│   ├── layout.js          # Root layout, metadata, fonts
│   └── page.js            # Main page composition
├── public/
│   ├── wildlife/          # Foto satwa endemik
│   ├── og-image.png       # Open Graph image
│   └── favicon.png        # Custom favicon
└── package.json
```

## Getting Started

```bash
# Clone repo
git clone https://github.com/k1rigayakun/sumbumi.git
cd sumbumi

# Install dependencies
npm install

# Run development server
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

## Sumber Data

Semua data yang ditampilkan bersumber dari:

- [Kementerian LHK](https://www.menlhk.go.id/) — Data deforestasi nasional
- [Auriga Nusantara](https://auriga.or.id/) — Monitoring deforestasi via satelit (STADI)
- [Mongabay Indonesia](https://www.mongabay.co.id/) — Investigasi lingkungan
- [IQAir](https://www.iqair.com/) — Data kualitas udara real-time
- [BMKG](https://www.bmkg.go.id/) — Data meteorologi & kualitas udara
- [BPS Sumut](https://sumut.bps.go.id/) — Statistik daerah
- [Dinas Kebersihan Kota Medan](https://pemkomedan.go.id/) — Data sampah kota

## Kredit Foto

| Spesies | Sumber |
|---------|--------|
| Harimau Sumatera | WWF Indonesia |
| Orangutan Sumatera | Mongabay |
| Gajah Sumatera | National Geographic |
| Badak Sumatera | [Wikipedia / Ltshears](https://commons.wikimedia.org/wiki/File:Sumatran_Rhino_2.jpg) |
| Orangutan Tapanuli | [Wikipedia / Maxime Aliaga](https://commons.wikimedia.org/wiki/File:Pongo_tapanuliensis.jpg) |

## Deployment

Project ini di-deploy ke Vercel. Push ke `main` branch untuk auto-deploy.

```bash
npm run build   # Verify production build
```

## Lisensi

MIT License — bebas digunakan untuk edukasi dan kepentingan umum.

---

<p align="center">
  Dibuat oleh <strong>Michael Deryl Aaron Matthew</strong><br/>
  Teknik Informatika — Universitas Sumatera Utara
</p>
