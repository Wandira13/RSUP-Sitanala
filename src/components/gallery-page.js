import React from "react"
import Fade from "react-reveal/Fade"

import HeroImage from "../images/mcu.jpg"
// Import gambar lainnya di sini
import Img1 from "../images/gempa.jpg"
import Img2 from "../images/igd.jpg" // Ganti sesuai nama file kamu
import Img3 from "../images/ab.jpg"
import Img4 from "../images/dir.jpg"
import Img5 from "../images/poliklinik.png"
import Img6 from "../images/direksi.jpg"

const Gallery = () => {
  // 1. Buat data array agar gambar bisa beda-beda
  const galleryData = [
    { id: 1, src: Img1, title: "Peduli Bencana", span: "md:col-span-1" },
    { id: 2, src: Img2, title: "Gedung Rumah Sakit Sitanala", span: "md:col-span-2" },
    { id: 3, src: Img3, title: "Pencapaian Penghargaan Rumah Sakit Sitanala", span: "md:col-span-2" },
    { id: 4, src: Img4, title: "Gedung Medical Chekup Rumah Sakit Sitanala", span: "md:col-span-1" },
    { id: 5, src: Img5, title: "Poli klinik Rumah Sakit Sitanala", span: "md:col-span-1" },
    { id: 6, src: Img6, title: "Jajaran Direksi Rumah Sakit Sitanala", span: "md:col-span-2" },
  ];

  return (
    <div className="overflow-hidden rounded-xl m-4 mt-24">
      <Fade duration={2200}>
        <div className="flex flex-col sm:flex-row mb-5">
          <div className="w-full sm:w-1/2 flex flex-col justify-center bg-gradient-to-r from-blue-300 to-blue-500 p-8 rounded-xl m-4">
            <h5 className="text-white text-4xl font-bold xxs:text-2xl xs:text-3xl sm:text-4xl lg:text-5xl mt-6">
              Gallery RSUP Dr. Sitanala
            </h5>
          </div>

          <div className="rounded-xl flex justify-center mt-5 w-full sm:w-1/2">
            <img 
              src={HeroImage} 
              alt="HeroImage" 
              className="rounded-xl object-cover max-w-[380px] h-auto"
            />
          </div>
        </div>
      </Fade>

      <div className="max-w-7xl mx-auto px-8 mt-5">
        <Fade bottom cascade>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 xl:gap-8">
            
            {/* 2. Gunakan .map() untuk menampilkan gambar secara dinamis */}
            {galleryData.map((item) => (
              <a
                key={item.id}
                href="#"
                className={`group relative flex h-48 items-end overflow-hidden rounded-lg bg-gray-100 md:h-80 ${item.span}`}
              >
                <img
                  src={item.src}
                  loading="lazy"
                  alt={item.title}
                  className="absolute inset-0 h-full w-full object-cover object-center transition duration-200 group-hover:scale-110"
                />

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-gray-800 via-transparent to-transparent opacity-50"></div>

                <span className="relative ml-4 mb-3 inline-block text-sm text-white md:ml-5 md:text-lg">
                  {item.title}
                </span>
              </a>
            ))}

          </div>
        </Fade>
      </div>
    </div>
  )
}

export default Gallery