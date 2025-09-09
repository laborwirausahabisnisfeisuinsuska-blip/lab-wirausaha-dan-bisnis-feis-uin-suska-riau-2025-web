import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-purple-50 flex flex-col items-center justify-center p-8">
      <img src="/logo.png" alt="Logo" className="w-32 h-32 mb-6" />
      <h1 className="text-3xl font-bold text-purple-800 mb-4 text-center">
        Laboratorium Kewirausahaan & Inkubator Bisnis FEIS UIN Suska Riau
      </h1>
      <p className="text-lg text-gray-700 max-w-2xl text-center mb-6">
        Wadah pembelajaran holistik untuk melahirkan wirausahawan kreatif,
        inovatif, dan berakhlak.
      </p>
      <nav className="space-x-4">
        <Link href="/about" className="text-purple-700 font-semibold hover:underline">Tentang</Link>
        <Link href="/gallery" className="text-purple-700 font-semibold hover:underline">Galeri</Link>
        <Link href="/contact" className="text-purple-700 font-semibold hover:underline">Kontak</Link>
      </nav>
    </div>
  )
}
