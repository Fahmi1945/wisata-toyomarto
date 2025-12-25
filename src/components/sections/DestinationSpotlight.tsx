import Image from 'next/image';
import SectionTitle from '@/components/ui/SectionTitle';
import FeatureCard from '@/components/ui/FeatureCard';

const spotlights = [
  {
    id: 1,
    title: 'Candi Badut',
    description:
      'Candi tertua di Jawa Timur yang dibangun pada abad ke-8. Saksi bisu kejayaan Kerajaan Kanjuruhan dengan arsitektur Hindu yang memukau.',
    image: '/images/wisata/candi-badut.jpg',
    features: ['Situs Bersejarah', 'Arsitektur Kuno', 'Spot Foto'],
  },
  {
    id: 2,
    title: 'Sumber Mata Air',
    description:
      'Mata air alami yang jernih dan menyegarkan, dikelilingi oleh pepohonan rindang. Tempat ideal untuk menikmati kesejukan alam.',
    image: '/images/wisata/sumber-air.jpg',
    features: ['Air Jernih', 'Suasana Sejuk', 'Wisata Keluarga'],
  },
];

export default function DestinationSpotlight() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <SectionTitle
          title="Destinasi Unggulan"
          subtitle="Temukan keajaiban sejarah dan keindahan alam di Toyomarto"
          centered
        />

        <div className="mt-12 space-y-20">
          {spotlights.map((spot, index) => (
            <div
              key={spot.id}
              className={`flex flex-col ${
                index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              } items-center gap-12`}
            >
              {/* Image */}
              <div className="w-full lg:w-1/2">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src={spot.image}
                    alt={spot.title}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="w-full lg:w-1/2">
                <h3 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                  {spot.title}
                </h3>
                <p className="text-lg text-gray-600 mb-6">{spot.description}</p>

                {/* Features */}
                <div className="flex flex-wrap gap-3">
                  {spot.features.map((feature) => (
                    <span
                      key={feature}
                      className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
