import { UMKM } from '@/types';

export const umkmData: UMKM[] = [
  {
    id: 'umkm-1',
    name: 'Cobek Batu Asli Pak Slamet',
    slug: 'cobek-batu-pak-slamet',
    category: 'Kerajinan', // Sebelumnya 'type'
    description: 'Pengrajin cobek batu kali asli yang sudah beroperasi lebih dari 20 tahun. Dijamin batu asli (andesit) bukan cor semen.',
    image: 'https://images.unsplash.com/photo-1603487742131-4160ec999306?q=80&w=2070&auto=format&fit=crop',
    address: 'Dusun Ngujung, Desa Toyomarto',
    owner: {
      name: 'Bapak Slamet',
      phone: '6281234567890' // Masuk ke dalam object owner sesuai interface
    },
    products: [
      {
        id: 'p1',
        name: 'Cobek Batu Diameter 20cm',
        price: 35000,
        description: 'Ukuran sedang, cocok untuk sambal harian.',
        image: '/images/umkm/cobek-small.jpg' // Pastikan file ini ada atau ganti URL placeholder
      },
      {
        id: 'p2',
        name: 'Lumpang Batu',
        price: 75000,
        description: 'Untuk menumbuk bumbu dalam jumlah banyak.',
        image: '/images/umkm/lumpang.jpg'
      }
    ]
  },
  {
    id: 'umkm-2',
    name: 'Klompen Lukis Toyomarto',
    slug: 'klompen-lukis',
    category: 'Fashion',
    description: 'Sandal kayu (bakiak/klompen) dengan sentuhan seni lukis modern. Nyaman dipakai dan estetik.',
    image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=1964&auto=format&fit=crop',
    address: 'Dusun Glatik, Desa Toyomarto',
    owner: {
      name: 'Ibu Marni',
      phone: '6285678901234'
    },
    products: [
      {
        id: 'k1',
        name: 'Klompen Batik',
        price: 25000,
        description: 'Sandal kayu dengan motif batik tulis.',
        image: '/images/umkm/klompen-batik.jpg'
      }
    ]
  }
];