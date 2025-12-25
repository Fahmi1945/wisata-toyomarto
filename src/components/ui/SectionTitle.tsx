interface SectionTitleProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionTitle({
  title,
  subtitle,
  centered = false,
  light = false,
}: SectionTitleProps) {
  return (
    <div className={`mb-8 ${centered ? 'text-center' : ''}`}>
      <h2
        className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-4 ${
          light ? 'text-white' : 'text-gray-800'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-lg md:text-xl max-w-2xl ${
            centered ? 'mx-auto' : ''
          } ${light ? 'text-gray-200' : 'text-gray-600'}`}
        >
          {subtitle}
        </p>
      )}
      {/* Decorative line */}
      <div
        className={`mt-4 h-1 w-20 bg-green-500 rounded-full ${
          centered ? 'mx-auto' : ''
        }`}
      />
    </div>
  );
}
