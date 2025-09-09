export default function Gallery() {
  return (
    <div className="min-h-screen bg-white p-10">
      <h1 className="text-2xl font-bold text-purple-800 mb-4">Galeri Kegiatan</h1>
      <p className="text-gray-700 mb-6">Dokumentasi kegiatan mahasiswa. (Foto kegiatan bisa ditambahkan di sini)</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-purple-100 h-40 flex items-center justify-center">Foto 1</div>
        <div className="bg-purple-100 h-40 flex items-center justify-center">Foto 2</div>
        <div className="bg-purple-100 h-40 flex items-center justify-center">Foto 3</div>
      </div>
    </div>
  )
}
