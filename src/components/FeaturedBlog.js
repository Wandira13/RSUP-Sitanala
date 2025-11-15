import React from "react"
import Fade from "react-reveal/Fade"
import hospitalBg from "../../src/images/logo.png"

const FeaturedBlog = () => {
  return (
    <Fade duration={2200}>
      <div className="bg-transparent">
        <div className="pt-6 px-6 lg:px-0 mx-auto max-w-screen-xl lg:pt-8">
          {/* Judul Section */}
          <h2 className="text-black text-4xl opacity-70 font-semibold pl-4">
            INFORMASI & EDUKASI
          </h2>
          <h3 className="text-white pl-4 text-6xl font-bold xxs:text-2xl xs:text-3xl sm:text-5xl lg:text-6xl bg-gradient-to-r from-[#26c6da] via-[#80deea] to-[#e0f7fa] bg-clip-text text-transparent">
            Berita & Artikel Kesehatan
          </h3>

          {/* Artikel Unggulan */}
          <div className="relative overflow-hidden bg-gradient-to-tr from-[#e0f7fa] via-[#80deea] to-[#26c6da] mt-10 rounded-2xl p-8 md:p-12 mb-8 shadow-lg transition-transform transform hover:scale-[1.02] hover:shadow-2xl">
            <img
              src={hospitalBg}
              alt="Pelayanan RS Sitanala"
              className="absolute inset-0 w-full h-full object-cover opacity-30"
            />

            <div className="relative z-10">
              <h2 className="text-black text-3xl font-bold mb-2">
                RS Dr. Sitanala Tingkatkan Layanan Pasien dengan Teknologi Digital
              </h2>
              <p className="text-lg text-black opacity-80 mb-6 max-w-3xl">
                Rumah Sakit Dr. Sitanala Tangerang kini menghadirkan inovasi digital
                dalam sistem pendaftaran dan rekam medis untuk memberikan layanan
                yang lebih cepat, efisien, dan nyaman bagi masyarakat.
              </p>
              <a
                href="/blog/digitalisasi-layanan"
                className="transition-all duration-300 ease-in-out inline-flex justify-center items-center py-2.5 px-6 text-base font-medium text-white rounded-lg bg-[#26c6da] hover:bg-[#0097a7]"
              >
                Baca Selengkapnya
                <svg
                  className="w-4 h-4 ml-2"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 14 10"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M1 5h12m0 0L9 1m4 4L9 9"
                  />
                </svg>
              </a>
            </div>
          </div>

          {/* Dua Artikel Lain */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Artikel 1 */}
            <div className="relative overflow-hidden bg-white rounded-2xl p-8 md:p-12 shadow-md transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
              <img
                src="https://images.unsplash.com/photo-1580281657521-4386efc57c3b?auto=format&fit=crop&w=900&q=80"
                alt="Pencegahan Penyakit"
                className="absolute inset-0 w-full h-full object-cover opacity-20"
              />
              <div className="relative z-10">
                <h2 className="text-gray-900 text-3xl font-bold mb-3">
                  Pentingnya Cek Kesehatan Rutin untuk Deteksi Dini
                </h2>
                <p className="text-lg font-normal text-gray-700 mb-6">
                  RS Dr. Sitanala mengajak masyarakat untuk melakukan pemeriksaan
                  kesehatan secara berkala sebagai langkah pencegahan terhadap
                  berbagai penyakit kronis seperti diabetes dan hipertensi.
                </p>
                <a
                  href="/blog/cek-kesehatan-rutin"
                  className="inline-flex justify-center items-center py-2.5 px-6 text-base font-medium text-white rounded-lg bg-[#26c6da] hover:bg-[#0097a7] transition-all duration-300"
                >
                  Baca Selengkapnya
                  <svg
                    className="w-4 h-4 ml-2"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 14 10"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M1 5h12m0 0L9 1m4 4L9 9"
                    />
                  </svg>
                </a>
              </div>
            </div>

            {/* Artikel 2 */}
            <div className="relative overflow-hidden bg-white rounded-2xl p-8 md:p-12 shadow-md transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
              <img
                src="https://images.unsplash.com/photo-1584467735871-bc179cfa0e4b?auto=format&fit=crop&w=900&q=80"
                alt="Pelayanan Kesehatan RS Sitanala"
                className="absolute inset-0 w-full h-full object-cover opacity-20"
              />
              <div className="relative z-10">
                <h2 className="text-gray-900 text-3xl font-bold mb-3">
                  Program Edukasi Gizi: Hidup Sehat Mulai dari Pola Makan
                </h2>
                <p className="text-lg font-normal text-gray-700 mb-6">
                  Melalui program edukasi gizi, RS Dr. Sitanala membantu pasien
                  memahami pentingnya pola makan seimbang untuk meningkatkan
                  kualitas hidup dan mencegah obesitas.
                </p>
                <a
                  href="/blog/edukasi-gizi"
                  className="inline-flex justify-center items-center py-2.5 px-6 text-base font-medium text-white rounded-lg bg-[#26c6da] hover:bg-[#0097a7] transition-all duration-300"
                >
                  Baca Selengkapnya
                  <svg
                    className="w-4 h-4 ml-2"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 14 10"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M1 5h12m0 0L9 1m4 4L9 9"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Fade>
  )
}

export default FeaturedBlog