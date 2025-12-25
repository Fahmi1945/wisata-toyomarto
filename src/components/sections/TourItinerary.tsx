import SectionTitle from '@/components/ui/SectionTitle';
import { itineraryItems } from '@/data/itinerary';

export default function TourItinerary() {
  return (
    <section id="rute" className="py-20 bg-gradient-to-b from-green-50 to-white">
      <div className="container mx-auto px-4">
        <SectionTitle
          title="Rute Perjalanan Wisata"
          subtitle="Ikuti perjalanan seru menjelajahi keindahan Desa Toyomarto"
          centered
        />

        {/* Timeline */}
        <div className="mt-12 max-w-3xl mx-auto">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-green-300" />

            {/* Timeline Items */}
            {itineraryItems.map((item, index) => (
              <div
                key={item.id}
                className={`relative flex items-center mb-8 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Dot */}
                <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-8 h-8 bg-green-500 rounded-full border-4 border-white shadow-lg flex items-center justify-center">
                  <span className="text-white text-xs font-bold">{index + 1}</span>
                </div>

                {/* Content */}
                <div
                  className={`ml-16 md:ml-0 md:w-5/12 ${
                    index % 2 === 0 ? 'md:mr-auto md:pr-12' : 'md:ml-auto md:pl-12'
                  }`}
                >
                  <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="bg-green-100 text-green-700 text-sm font-semibold px-3 py-1 rounded-full">
                        {item.time}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-600">{item.description}</p>
                    {item.duration && (
                      <p className="text-sm text-green-600 mt-3 font-medium">
                        ⏱️ Durasi: {item.duration}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
