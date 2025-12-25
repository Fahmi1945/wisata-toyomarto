import Link from 'next/link';
import { navigationLinks } from '@/data/navigation';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Info Desa */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-green-400">Desa Toyomarto</h3>
            <p className="text-gray-400 mb-4">
              Desa wisata yang kaya akan keindahan alam, sejarah, dan budaya 
              di Kecamatan Singosari, Kabupaten Malang.
            </p>
            <address className="text-gray-400 not-italic">
              <p>Jl. Raya Toyomarto</p>
              <p>Kec. Singosari, Kab. Malang</p>
              <p>Jawa Timur, Indonesia</p>
            </address>
          </div>

          {/* Navigasi */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-green-400">Navigasi</h3>
            <ul className="space-y-2">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Peta Lokasi */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-green-400">Lokasi</h3>
            <div className="aspect-video bg-gray-800 rounded-lg overflow-hidden">
              {/* Embed Google Maps di sini */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15805.123456789!2d112.1234567!3d-7.1234567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwMTInMzQuNiJTIDExMsKwMTInMzQuNiJF!5e0!3m2!1sid!2sid!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi Desa Toyomarto"
              />
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} Desa Wisata Toyomarto. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
