import Image from 'next/image';
import Button from '@/components/ui/Button';

export default function Hero() {
  return (
    <section id="beranda" className="relative min-h-screen flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero/hero-bg.jpg"
          alt="Pemandangan Desa Toyomarto"
          fill
          className="object-cover"
          priority
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
          Selamat Datang di
          <span className="block text-green-400">Desa Toyomarto</span>
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8 text-gray-200">
          Temukan keindahan alam, kekayaan sejarah, dan kehangatan budaya 
          di desa wisata yang memukau di lereng Gunung Arjuno.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button href="#wisata" variant="primary" size="lg">
            Jelajahi Wisata
          </Button>
          <Button href="#rute" variant="outline" size="lg">
            Lihat Rute Tur
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
}
