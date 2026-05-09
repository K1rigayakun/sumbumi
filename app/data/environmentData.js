// ============================================================
// DATA LINGKUNGAN TERVERIFIKASI - SUMBUMI
// Semua data bersumber dari lembaga resmi & media terverifikasi
// ============================================================

export const wasteData = {
  title: "Sampah",
  icon: "Trash2",
  color: "#F59E0B",
  headline: "2.000 ton sampah setiap hari",
  subline: "Setara berat 400 gajah dewasa. Lebih dari separuhnya tidak terkelola.",
  stats: [
    { label: "Sampah harian Medan", value: 2000, unit: "ton/hari", source: "Kompas.id", sourceUrl: "https://kompas.id", year: 2023 },
    { label: "Sampah tahunan Medan", value: 645661, unit: "ton", source: "SIPSN Kemenlhk", sourceUrl: "https://sipsn.menlhk.go.id", year: 2023 },
    { label: "Berakhir di TPA", value: 800, unit: "ton/hari", source: "Kompas.id", sourceUrl: "https://kompas.id", year: 2023 },
    { label: "Tidak terkelola", value: 1200, unit: "ton/hari", source: "Kompas.id", sourceUrl: "https://kompas.id", year: 2023 },
    { label: "Sampah terpilah", value: 13, unit: "%", source: "Bank Sampah New Normal", sourceUrl: "https://kompas.id", year: 2023 },
  ],
  chartData: [
    { city: "Jakarta Utara", value: 830.7, highlight: false },
    { city: "Jakarta Barat", value: 748.1, highlight: false },
    { city: "Jakarta Selatan", value: 719.5, highlight: false },
    { city: "Surabaya", value: 657.0, highlight: false },
    { city: "Medan", value: 645.7, highlight: true },
    { city: "Bekasi", value: 637.8, highlight: false },
    { city: "Jakarta Timur", value: 612.3, highlight: false },
    { city: "Jakarta Pusat", value: 521.4, highlight: false },
    { city: "Tangerang", value: 467.2, highlight: false },
    { city: "Depok", value: 401.6, highlight: false },
  ],
  compositionData: [
    { name: "Rumah Tangga", value: 56.82, color: "#F59E0B" },
    { name: "Pasar Tradisional", value: 13.5, color: "#EF4444" },
    { name: "Komersial", value: 10.9, color: "#8B5CF6" },
    { name: "Fasilitas Publik", value: 6.8, color: "#3B82F6" },
    { name: "Lainnya", value: 11.98, color: "#6B7280" },
  ],
  nationalTotal: { value: 20.25, unit: "juta ton", year: 2025, source: "Databoks/KLH" },
};

export const pollutionData = {
  title: "Polusi Udara",
  icon: "Wind",
  color: "#EF4444",
  headline: "AQI 184: Sangat Tidak Sehat",
  subline: "Medan pernah tercatat sebagai kota dengan polusi udara terburuk di Indonesia.",
  stats: [
    { label: "AQI tertinggi tercatat", value: 184, unit: "AQI", source: "Kompas.com", sourceUrl: "https://kompas.com", year: 2025 },
    { label: "AQI rekor 2024", value: 163, unit: "AQI", source: "IQAir", sourceUrl: "https://iqair.com", year: 2024 },
    { label: "PM2.5 rata-rata", value: 40, unit: "µg/m³", source: "aqi.in", sourceUrl: "https://aqi.in", year: 2025 },
  ],
  aqiLevels: [
    { range: "0-50", label: "Baik", color: "#22C55E", desc: "Aman untuk semua orang" },
    { range: "51-100", label: "Sedang", color: "#F59E0B", desc: "Sensitif perlu hati-hati" },
    { range: "101-150", label: "Tidak Sehat (Sensitif)", color: "#F97316", desc: "Kelompok sensitif terdampak" },
    { range: "151-200", label: "Tidak Sehat", color: "#EF4444", desc: "Semua orang terdampak" },
    { range: "201-300", label: "Sangat Tidak Sehat", color: "#7C3AED", desc: "Peringatan kesehatan darurat" },
    { range: "300+", label: "Berbahaya", color: "#991B1B", desc: "Kondisi darurat kesehatan" },
  ],
  cityComparison: [
    { city: "Medan", aqi: 184, status: "Sangat Tidak Sehat" },
    { city: "Jakarta", aqi: 156, status: "Tidak Sehat" },
    { city: "Surabaya", aqi: 89, status: "Sedang" },
    { city: "Bandung", aqi: 72, status: "Sedang" },
    { city: "Semarang", aqi: 46, status: "Baik" },
  ],
  youthPriority: { value: 82, unit: "%", desc: "anak muda anggap polusi udara isu paling mendesak", source: "Survei Populix", year: 2024 },
};

export const deforestationData = {
  title: "Deforestasi",
  icon: "TreePine",
  color: "#DC2626",
  headline: "99 hektar hutan hilang per hari",
  subline: "Rata-rata hutan Sumatera Utara yang lenyap setiap harinya.",
  stats: [
    { label: "Deforestasi neto Sumatera 2024", value: 78030.6, unit: "hektar", source: "Kemenhut 2025", sourceUrl: "https://databoks.katadata.co.id", year: 2024 },
    { label: "Deforestasi Sumut 2025", value: 20512, unit: "hektar", source: "Auriga / Mongabay", sourceUrl: "https://mongabay.co.id", year: 2025 },
    { label: "Hutan hilang per hari (rata-rata)", value: 99.46, unit: "hektar", source: "Kompas Data", sourceUrl: "https://kompas.id", year: "1990-2024" },
    { label: "Batang Toru deforestasi", value: 72938, unit: "hektar", source: "WALHI", sourceUrl: "https://walhi.or.id", year: "2016-2024" },
    { label: "Total hilang (Aceh+Sumut+Sumbar)", value: 1200000, unit: "hektar", source: "Kompas Data", sourceUrl: "https://kompas.id", year: "1990-2024" },
  ],
  trendData: [
    { year: "2020", sumut: 3621, sumatera: 41668 },
    { year: "2021", sumut: 4890, sumatera: 39900 },
    { year: "2022", sumut: 5234, sumatera: 52100 },
    { year: "2023", sumut: 7303, sumatera: 61575 },
    { year: "2024", sumut: 7141, sumatera: 78030 },
    { year: "2025*", sumut: 20512, sumatera: 95000 },
  ],
  wildlife: [
    { species: "Harimau Sumatera", habitatLost: 78049, unit: "ha", image: "/wildlife/harimau.jpg", credit: "WWF Indonesia" },
    { species: "Orangutan Sumatera", habitatLost: 16519, unit: "ha", image: "/wildlife/orangutan.jpg", credit: "Mongabay" },
    { species: "Gajah Sumatera", habitatLost: 25301, unit: "ha", image: "/wildlife/gajah.jpg", credit: "National Geographic" },
    { species: "Badak Sumatera", habitatLost: 18477, unit: "ha", image: "/wildlife/badak.jpg", credit: "Wikipedia / Ltshears" },
    { species: "Orangutan Tapanuli", habitatLost: 505, unit: "ha", image: "/wildlife/tapanuli.jpg", credit: "Wikipedia / Maxime Aliaga" },
  ],
  nationalDeforestation2025: { value: 433751, unit: "hektar", change: "+66%", source: "Auriga STADI 2025" },
};

export const nationalIssues = [
  {
    title: "Banjir & Longsor Sumatera",
    fact: "Banjir bandang November 2025 di Aceh, Sumut, dan Sumbar merenggut ratusan nyawa. Penyebab utama: hilangnya tutupan hutan di DAS.",
    source: "Kompas.id, Desember 2025",
    icon: "Droplets",
    color: "#3B82F6",
  },
  {
    title: "Sampah Plastik Laut",
    fact: "Indonesia adalah penyumbang sampah plastik laut terbesar kedua di dunia. Sungai-sungai besar masih menjadi jalur utama sampah menuju laut.",
    source: "World Resources Institute",
    icon: "Waves",
    color: "#06B6D4",
  },
  {
    title: "Kebakaran Hutan & Lahan",
    fact: "Lebih dari 300 ribu hektar hutan gambut terbakar di Kalimantan akibat El Niño 2025, mengirim kabut asap lintas negara.",
    source: "BNPB, 2025",
    icon: "Flame",
    color: "#F97316",
  },
  {
    title: "Krisis Iklim Global",
    fact: "2021-2025 adalah periode terpanas dalam sejarah manusia. Emisi karbon global mencapai 36,8 miliar ton CO₂ pada 2024 — rekor tertinggi.",
    source: "WMO & Global Carbon Project",
    icon: "Thermometer",
    color: "#EF4444",
  },
  {
    title: "Bencana Hidrometeorologi",
    fact: "BNPB mencatat lebih dari 3.800 kejadian bencana hidrometeorologi sepanjang 2024, mayoritas banjir dan longsor.",
    source: "BNPB, 2024",
    icon: "CloudRain",
    color: "#8B5CF6",
  },
  {
    title: "Pengelolaan Sampah Tidak Efisien",
    fact: "42% masyarakat Indonesia menilai pengelolaan sampah adalah masalah lingkungan paling mendesak untuk diselesaikan.",
    source: "Survei PP17, Q2 2025",
    icon: "Recycle",
    color: "#10B981",
  },
];

export const actionSteps = [
  {
    number: "01",
    title: "Pilah Sampahmu",
    desc: "Mulai dari rumah. Pisahkan sampah organik, anorganik, dan B3. Satu langkah kecil yang mengubah banyak hal.",
    icon: "Trash2",
  },
  {
    number: "02",
    title: "Kurangi Plastik Sekali Pakai",
    desc: "Bawa tumbler, tas belanja sendiri, dan tolak sedotan plastik. Setiap plastik yang kamu tolak = satu yang tidak berakhir di laut.",
    icon: "ShoppingBag",
  },
  {
    number: "03",
    title: "Tanam & Rawat Pohon",
    desc: "Ikut program reboisasi komunitas lokal. Satu pohon menyerap ~22 kg CO₂ per tahun dan menjadi rumah bagi puluhan spesies.",
    icon: "TreePine",
  },
  {
    number: "04",
    title: "Gunakan Transportasi Ramah Lingkungan",
    desc: "Jalan kaki, bersepeda, atau gunakan transportasi umum. Kurangi jejak karbonmu setiap hari.",
    icon: "Bike",
  },
  {
    number: "05",
    title: "Sebarkan Kesadaran",
    desc: "Bagikan informasi ini. Ajak teman dan keluarga. Perubahan dimulai dari percakapan sederhana.",
    icon: "Share2",
  },
];

export const sdgGoals = [
  { number: 4, title: "Pendidikan Berkualitas", desc: "Edukasi lingkungan yang inklusif dan mudah diakses" },
  { number: 11, title: "Kota Berkelanjutan", desc: "Mendorong pengelolaan sampah dan polusi perkotaan" },
  { number: 13, title: "Penanganan Iklim", desc: "Kesadaran terhadap perubahan iklim dan dampaknya" },
  { number: 15, title: "Kehidupan di Darat", desc: "Melindungi hutan dan keanekaragaman hayati" },
];

export const michaelProfile = {
  name: "Michael Deryl Aaron Matthew",
  title: "Mahasiswa D3 Teknik Informatika",
  institution: "Fakultas Vokasi, Universitas Sumatera Utara",
  semester: "Semester 4",
};

export const sources = [
  { name: "SIPSN Kemenlhk", url: "https://sipsn.menlhk.go.id" },
  { name: "Kompas.id", url: "https://kompas.id" },
  { name: "IQAir", url: "https://iqair.com" },
  { name: "Auriga Nusantara", url: "https://auriga.or.id" },
  { name: "Mongabay Indonesia", url: "https://mongabay.co.id" },
  { name: "Global Forest Watch", url: "https://globalforestwatch.org" },
  { name: "WMO (World Met. Org)", url: "https://wmo.int" },
  { name: "WALHI", url: "https://walhi.or.id" },
  { name: "Databoks Katadata", url: "https://databoks.katadata.co.id" },
  { name: "Survei Populix", url: "https://populix.co" },
];
