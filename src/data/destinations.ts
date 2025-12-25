import { Destination } from '@/types';

export const destinations: Destination[] = [
  {
    id: '1',
    name: 'Candi Badut',
    slug: 'candi-badut',
    category: 'Sejarah',
    shortDescription:
      'Candi tertua di Jawa Timur, peninggalan Kerajaan Kanjuruhan abad ke-8.',
    fullDescription:
      'Candi Badut merupakan candi Hindu tertua di Jawa Timur yang dibangun pada masa Kerajaan Kanjuruhan sekitar abad ke-8 Masehi. Candi ini memiliki arsitektur yang unik dengan gaya perpaduan Hindu-Buddha. Lokasi candi yang berada di tengah sawah memberikan suasana yang tenang dan cocok untuk wisata sejarah serta fotografi.',
    image: '/images/wisata/candi-badut.jpg',
    gallery: [
      '/images/wisata/candi-badut-1.jpg',
      '/images/wisata/candi-badut-2.jpg',
      '/images/wisata/candi-badut-3.jpg',
    ],
    location: {
      address: 'Dusun Badut, Desa Toyomarto',
      coordinates: {
        lat: -7.9234567,
        lng: 112.6789012,
      },
    },
    openingHours: '08:00 - 17:00 WIB',
    ticketPrice: 'Gratis',
    facilities: ['Parkir', 'Toilet', 'Warung'],
    featured: true,
  },
  {
    id: '2',
    name: 'Sumber Jenon',
    slug: 'sumber-jenon',
    category: 'Alam',
    shortDescription:
      'Sumber mata air alami dengan air yang jernih dan sejuk di tengah hutan.',
    fullDescription:
      'Sumber Jenon adalah mata air alami yang terletak di kawasan hutan Desa Toyomarto. Air yang mengalir sangat jernih dan dingin, berasal dari resapan air Gunung Arjuno. Tempat ini menjadi favorit warga untuk berendam, memancing, atau sekadar menikmati udara segar pegunungan.',
    image: '/images/wisata/sumber-jenon.jpg',
    gallery: [
      '/images/wisata/sumber-jenon-1.jpg',
      '/images/wisata/sumber-jenon-2.jpg',
    ],
    location: {
      address: 'Dusun Jenon, Desa Toyomarto',
      coordinates: {
        lat: -7.9123456,
        lng: 112.6890123,
      },
    },
    openingHours: '07:00 - 17:00 WIB',
    ticketPrice: 'Rp 5.000',
    facilities: ['Parkir', 'Toilet', 'Kamar Bilas', 'Warung'],
    featured: true,
  },
  {
    id: '3',
    name: 'Bukit Pandang Arjuno',
    slug: 'bukit-pandang-arjuno',
    category: 'Alam',
    shortDescription:
      'Spot terbaik untuk menikmati pemandangan Gunung Arjuno dan matahari terbit.',
    fullDescription:
      'Bukit Pandang Arjuno merupakan destinasi favorit bagi para pecinta alam dan fotografi. Dari puncak bukit ini, pengunjung dapat menikmati pemandangan spektakuler Gunung Arjuno, hamparan sawah terasering, dan keindahan matahari terbit. Cocok untuk camping atau sekadar piknik bersama keluarga.',
    image: '/images/wisata/bukit-pandang.jpg',
    gallery: [
      '/images/wisata/bukit-pandang-1.jpg',
      '/images/wisata/bukit-pandang-2.jpg',
    ],
    location: {
      address: 'Dusun Pandang, Desa Toyomarto',
      coordinates: {
        lat: -7.9012345,
        lng: 112.6901234,
      },
    },
    openingHours: '24 Jam',
    ticketPrice: 'Rp 10.000',
    facilities: ['Parkir', 'Toilet', 'Area Camping', 'Warung'],
    featured: true,
  },
  {
    id: '4',
    name: 'Air Terjun Coban Toyomarto',
    slug: 'coban-toyomarto',
    category: 'Alam',
    shortDescription: 'Air terjun tersembunyi dengan ketinggian 25 meter.',
    fullDescription:
      'Air Terjun Coban Toyomarto adalah permata tersembunyi di Desa Toyomarto. Dengan ketinggian sekitar 25 meter, air terjun ini menawarkan pemandangan yang memukau dan udara yang sangat segar. Perjalanan menuju lokasi melewati hutan pinus yang rindang, menambah pengalaman petualangan bagi pengunjung.',
    image: '/images/wisata/coban-toyomarto.jpg',
    gallery: ['/images/wisata/coban-toyomarto-1.jpg'],
    location: {
      address: 'Dusun Coban, Desa Toyomarto',
      coordinates: {
        lat: -7.8901234,
        lng: 112.7012345,
      },
    },
    openingHours: '07:00 - 16:00 WIB',
    ticketPrice: 'Rp 15.000',
    facilities: ['Parkir', 'Toilet', 'Pemandu Lokal'],
    featured: false,
  },
];
