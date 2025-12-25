# 🏞️ Wisata Toyomarto

Website informasi pariwisata Desa Toyomarto yang menampilkan destinasi wisata, UMKM lokal, dan rute perjalanan wisata.

## 📖 Deskripsi

Wisata Toyomarto adalah website yang dibangun menggunakan **Next.js 16** dengan **TypeScript** dan **Tailwind CSS**. Website ini bertujuan untuk mempromosikan potensi wisata dan UMKM di Desa Toyomarto.

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Runtime**: [React 19](https://react.dev/)
- **Linting**: [ESLint 9](https://eslint.org/)

## 📁 Struktur Folder

```
wisata-toyomarto/
├── .git/                          # Git version control
├── .gitignore                     # Git ignore file
├── .next/                         # Next.js build output
├── node_modules/                  # Dependencies
├── public/                        # Static assets
│   ├── icons/                     # Icon assets
│   └── images/                    # Image assets
│       ├── hero/                  # Hero section images
│       ├── rute/                  # Route/itinerary images
│       ├── umkm/                  # UMKM product images
│       └── wisata/                # Tourism destination images
├── src/                           # Source code
│   ├── app/                       # Next.js App Router
│   │   ├── (routes)/              # Route groups
│   │   │   ├── umkm/              # UMKM pages
│   │   │   │   └── [slug]/        # Dynamic UMKM detail page
│   │   │   │       └── page.tsx
│   │   │   └── wisata/            # Wisata pages
│   │   │       └── [slug]/        # Dynamic wisata detail page
│   │   │           └── page.tsx
│   │   ├── favicon.ico            # Favicon
│   │   ├── globals.css            # Global styles
│   │   ├── layout.tsx             # Root layout
│   │   └── page.tsx               # Homepage
│   ├── components/                # React components
│   │   ├── layout/                # Layout components
│   │   │   ├── Footer.tsx         # Footer component
│   │   │   └── Navbar.tsx         # Navigation bar component
│   │   ├── sections/              # Page section components
│   │   │   ├── DestinationSpotlight.tsx  # Featured destination
│   │   │   ├── Hero.tsx           # Hero section
│   │   │   ├── TourismGrid.tsx    # Tourism grid display
│   │   │   ├── TourItinerary.tsx  # Tour route/itinerary
│   │   │   └── UMKMTeaser.tsx     # UMKM preview section
│   │   └── ui/                    # Reusable UI components
│   │       ├── Button.tsx         # Button component
│   │       ├── FeatureCard.tsx    # Feature card component
│   │       └── SectionTitle.tsx   # Section title component
│   ├── data/                      # Static data
│   │   ├── destinations.ts        # Tourism destinations data
│   │   ├── itinerary.ts           # Tour itinerary data
│   │   └── navigation.ts          # Navigation menu data
│   ├── lib/                       # Utility libraries
│   │   └── utils.ts               # Utility functions
│   └── types/                     # TypeScript types
│       └── index.ts               # Type definitions
├── eslint.config.mjs              # ESLint configuration
├── next-env.d.ts                  # Next.js TypeScript declarations
├── next.config.ts                 # Next.js configuration
├── package-lock.json              # Dependency lock file
├── package.json                   # Project dependencies
├── postcss.config.mjs             # PostCSS configuration
├── README.md                      # Project documentation
└── tsconfig.json                  # TypeScript configuration
```

## 🚀 Getting Started

### Prerequisites

Pastikan Anda sudah menginstall:

- [Node.js](https://nodejs.org/) (v18 atau lebih baru)
- [npm](https://www.npmjs.com/) atau [yarn](https://yarnpkg.com/) atau [pnpm](https://pnpm.io/)

### Installation

1. Clone repository ini:

   ```bash
   git clone <repository-url>
   cd wisata-toyomarto
   ```

2. Install dependencies:

   ```bash
   npm install
   # atau
   yarn install
   # atau
   pnpm install
   ```

3. Jalankan development server:

   ```bash
   npm run dev
   # atau
   yarn dev
   # atau
   pnpm dev
   ```

4. Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

## 📜 Scripts

| Script          | Deskripsi                             |
| --------------- | ------------------------------------- |
| `npm run dev`   | Menjalankan development server        |
| `npm run build` | Build aplikasi untuk production       |
| `npm run start` | Menjalankan production server         |
| `npm run lint`  | Menjalankan ESLint untuk code linting |

## 📂 Struktur Komponen

### Layout Components

- **Navbar**: Navigasi utama website
- **Footer**: Footer website

### Section Components

- **Hero**: Banner utama halaman
- **DestinationSpotlight**: Highlight destinasi unggulan
- **TourismGrid**: Grid display destinasi wisata
- **TourItinerary**: Rute dan jadwal perjalanan wisata
- **UMKMTeaser**: Preview produk UMKM

### UI Components

- **Button**: Komponen tombol yang reusable
- **FeatureCard**: Card untuk menampilkan fitur/item
- **SectionTitle**: Judul section yang konsisten

## 🔗 Halaman

| Route            | Deskripsi               |
| ---------------- | ----------------------- |
| `/`              | Halaman utama           |
| `/wisata/[slug]` | Detail destinasi wisata |
| `/umkm/[slug]`   | Detail produk UMKM      |

## 🎨 Styling

Project ini menggunakan **Tailwind CSS 4** untuk styling. Konfigurasi global styles terdapat di `src/app/globals.css`.

## 📝 License

Project ini dibuat untuk keperluan KKM (Kuliah Kerja Masyarakat).

## 👥 Contributors

- Tim KKM Desa Toyomarto

---

Made with ❤️ for Desa Toyomarto
