import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-heading',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata = {
  title: 'SumBumi - Visualisasi Data Lingkungan Sumatera Utara',
  description:
    'Visualisasi data lingkungan Sumatera Utara: sampah, polusi udara, deforestasi. Semua data bersumber dari lembaga resmi.',
  keywords: [
    'SumBumi', 'lingkungan', 'Sumatera Utara', 'Medan', 'sampah', 'polusi', 'deforestasi',
    'edukasi lingkungan', 'data lingkungan', 'SDG', 'visualisasi data',
  ],
  authors: [{ name: 'Michael Deryl Aaron Matthew' }],
  creator: 'Michael Deryl Aaron Matthew',
  publisher: 'SumBumi',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'SumBumi - Visualisasi Data Lingkungan Sumatera Utara',
    description: 'Medan menghasilkan 2.000 ton sampah/hari, AQI pernah 184, dan 99 ha hutan hilang per hari. Lihat data lengkapnya.',
    url: 'https://sumbumi.vercel.app',
    siteName: 'SumBumi',
    locale: 'id_ID',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'SumBumi - Platform Visualisasi Data Lingkungan Sumatera Utara',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SumBumi - Data Lingkungan Sumatera Utara',
    description: 'Medan: 2.000 ton sampah/hari, AQI 184, 99 ha hutan hilang/hari. Semua data dari sumber resmi.',
    images: ['/og-image.png'],
  },
  metadataBase: new URL('https://sumbumi.vercel.app'),
  icons: {
    icon: '/favicon.png',
    apple: '/apple-icon.png',
  },
  alternates: {
    canonical: 'https://sumbumi.vercel.app',
  },
};

export const viewport = {
  themeColor: '#064E3B',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
