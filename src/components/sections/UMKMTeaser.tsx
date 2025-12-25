import Image from 'next/image';
import SectionTitle from '@/components/ui/SectionTitle';
import Button from '@/components/ui/Button';

const umkmHighlights = [
  {
    id: 1,
    name: 'Kerajinan Bambu',
    image: '/images/umkm/kerajinan-bambu.jpg',
    description: 'Produk kerajinan tangan dari bambu berkualitas tinggi.',
  },
  {
    id: 2,
    name: 'Kopi Toyomarto',
    image: '/images/umkm/kopi-lokal.jpg',
    description: 'Kopi arabika pilihan dari lereng Gunung Arjuno.',
  },
  {
    id: 3,
    name: 'Oleh-oleh Khas',
    image: '/images/umkm/oleh-oleh.jpg',
    description: 'Berbagai makanan dan souvenir khas desa.',
  },
];

export default function UMKMTeaser() {
  return (
    <section id="umkm" className="py-20 bg-amber-50">
      <div className="container mx-auto px-4">
        <SectionTitle
          title="Produk UMKM Lokal"
          subtitle="Dukung ekonomi lokal dengan produk berkualitas dari pengrajin desa"
          centered
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {umkmHighlights.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="relative h-48">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {item.name}
                </h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button href="#kontak" variant="secondary" size="lg">
            Hubungi Pengrajin
          </Button>
        </div>
      </div>
    </section>
  );
}
