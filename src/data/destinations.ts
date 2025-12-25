import { Destination } from '@/types';

export const destinations: Destination[] = [
  {
    id: '1',
    name: 'Candi Sumberawan',
    slug: 'candi-sumberawan',
    category: 'Sejarah',
    shortDescription: 'Satu-satunya stupa Buddha di Jawa Timur dengan suasana hutan pinus yang asri.',
    fullDescription: 'Candi Sumberawan merupakan situs purbakala peninggalan Kerajaan Singhasari. Berbeda dengan candi lain, bangunan ini berbentuk stupa murni tanpa tangga maupun relief, melambangkan kesederhanaan dan kesucian.',
    image: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?q=80&w=2070&auto=format&fit=crop',
    gallery: [
       'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?q=80&w=2070&auto=format&fit=crop',
       'https://images.unsplash.com/photo-1627918536868-b326d9f0f95e?q=80&w=2070&auto=format&fit=crop'
    ],
    location: {
      address: 'Desa Toyomarto, Kec. Singosari, Kab. Malang',
      coordinates: { 
        lat: -7.8689, 
        lng: 112.6467 
      }
    },
    openingHours: '07.00 - 17.00 WIB',
    ticketPrice: 'Rp 5.000',
    facilities: ['Area Parkir', 'Toilet', 'Warung Makan', 'Spot Foto', 'Musholla'],
    featured: true
  },
  {
    id: '2',
    name: 'Sumber Air Tirta',
    slug: 'sumber-air-tirta',
    category: 'Alam',
    shortDescription: 'Mata air alami yang jernih dan menyegarkan langsung dari pegunungan.',
    fullDescription: 'Sumber mata air yang dipercaya memiliki khasiat dan kesegaran alami. Lokasinya yang berada di rerimbunan pohon besar membuat area ini sangat sejuk dan cocok untuk relaksasi.',
    image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?q=80&w=2070&auto=format&fit=crop',
    location: {
      address: 'Kawasan Sumberawan, Toyomarto',
      coordinates: { 
        lat: -7.8695, 
        lng: 112.6470 
      }
    },
    openingHours: '24 Jam',
    ticketPrice: 'Gratis',
    facilities: ['Toilet', 'Gazebo', 'Warung'],
    featured: true
  }
];