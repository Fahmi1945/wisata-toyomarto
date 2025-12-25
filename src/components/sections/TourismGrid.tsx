import Image from 'next/image';
import Link from 'next/link';
import SectionTitle from '@/components/ui/SectionTitle';
import { destinations } from '@/data/destinations';

export default function TourismGrid() {
  // Ambil 3 destinasi unggulan
  const featuredDestinations = destinations.slice(0, 3);

  return (
    <section id="wisata" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <SectionTitle
          title="Pesona Wisata Toyomarto"
          subtitle="Jelajahi keindahan alam dan warisan budaya yang memikat"
          centered
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {featuredDestinations.map((destination) => (
            <Link
              key={destination.id}
              href={`/wisata/${destination.slug}`}
              className="group"
            >
              <article className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={destination.image}
                    alt={destination.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-green-500 text-white text-sm px-3 py-1 rounded-full">
                      {destination.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-green-600 transition-colors">
                    {destination.name}
                  </h3>
                  <p className="text-gray-600 line-clamp-2">
                    {destination.shortDescription}
                  </p>
                  <div className="mt-4 flex items-center text-green-600 font-medium">
                    <span>Selengkapnya</span>
                    <svg
                      className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
