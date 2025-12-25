import Image from 'next/image';
import { FeatureCardProps } from '@/types';

export default function FeatureCard({
  title,
  description,
  icon,
  image,
  className = '',
}: FeatureCardProps) {
  return (
    <div
      className={`bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${className}`}
    >
      {/* Icon or Image */}
      {image ? (
        <div className="relative w-16 h-16 mb-4 rounded-xl overflow-hidden">
          <Image src={image} alt={title} fill className="object-cover" />
        </div>
      ) : icon ? (
        <div className="w-16 h-16 mb-4 bg-green-100 rounded-xl flex items-center justify-center text-green-600 text-3xl">
          {icon}
        </div>
      ) : null}

      {/* Title */}
      <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>

      {/* Description */}
      <p className="text-gray-600">{description}</p>
    </div>
  );
}
