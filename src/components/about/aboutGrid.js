import React from "react"

const AboutGrid = () => {
  return (
    <div className="max-w-7xl mx-auto my-20 px-4">
      <h2 className="text-3xl font-bold text-center mb-10">Visi & Misi</h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 justify-items-center">

        {/* Visi */}
        <div className="bg-white shadow-lg rounded-xl p-6 w-full">
          <h3 className="text-xl font-semibold mb-3">Visi</h3>
          <p className="text-gray-700 leading-relaxed">
            “Mewujudkan layanan kesehatan yang berkualitas dan terpercaya.”
          </p>
        </div>

        {/* Misi */}
        <div className="bg-white shadow-lg rounded-xl p-6 w-full">
          <h3 className="text-xl font-semibold mb-3">Misi</h3>
          <ul className="text-gray-700 leading-relaxed list-disc pl-5">
            <li>Memperbaiki fasilitas pendukung dan waktu tunggu pelayanan untuk meningkatkan kepuasan pasien Meningkatkan produktivitas kerja dengan melakukan perbaikan</li>
            <li>sistem remunerasi, pelatihan dan pengembangan karir yang berkeadilan </li>
            <li>Standarisasi pelayanan dengan Panduan Praktek Klinis (PPK) dan clinical pathway, serta peningkatan riset medis.</li>
          </ul>
        </div>

        {/* Tujuan (opsional) */}
        <div className="bg-white shadow-lg rounded-xl p-6 w-full">
          <h3 className="text-xl font-semibold mb-3">Tujuan</h3>
          <p className="text-gray-700 leading-relaxed">
            Rumah Sakit dengan pelayanan unggulan di level Asia dengan pertumbuhan yang berkelanjutan
          </p>
        </div>

      </div>
    </div>
  )
}

export default AboutGrid
