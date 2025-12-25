import { notFound } from 'next/navigation';

interface WisataDetailPageProps {
  params: {
    slug: string;
  };
}

export default function WisataDetailPage({ params }: WisataDetailPageProps) {
  const { slug } = params;

  // TODO: Fetch data wisata berdasarkan slug
  // Jika tidak ditemukan, panggil notFound()

  return (
    <main className="min-h-screen">
      <div className="container mx-auto px-4 py-20">
        <h1 className="text-4xl font-bold">Detail Wisata: {slug}</h1>
        {/* Konten detail wisata akan ditambahkan di sini */}
      </div>
    </main>
  );
}
