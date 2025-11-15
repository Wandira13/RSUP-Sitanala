import React from "react"
import Fade from "react-reveal/Fade"

import hero from "../../images/kemenkes.png"

const Header = () => {
  return (
    <Fade duration={2200}>
      <div className="max-w-7xl mx-auto lg:px-6 md:px-3 mt-[200px]">
        <div className="my-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-0 xl:mt-28 flex gap-10 lg:flex-justify lg:flex flex-col lg:flex-row flex-col-reverse">
          
          {/* Bagian teks utama */}
          <div className="text-center lg:text-left flex flex-col justify-center">
            <h1 className="text-black text-4xl font-semibold opacity-70">
              Selamat Datang di
            </h1>
            <h2 className="bg-clip-text text-toska text-6xl font-bold xxs:text-2xl xs:text-3xl sm:text-5xl lg:text-6xl">
              RSUP Dr. Sitanala Tangerang
            </h2>

            <p className="mt-3 text-base text-gray-700 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
              Rumah Sakit Umum Pusat Dr. Sitanala merupakan rumah sakit pemerintah 
              yang berkomitmen memberikan pelayanan kesehatan terbaik untuk seluruh masyarakat,
              dengan tenaga medis profesional dan fasilitas modern di Kota Tangerang.
            </p>

            <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
              <div className="rounded-md">
                <a
                  href="/contact"
                  className="myButton"
                >
                    Hubungi Kami
                    
                </a>
              </div>
              <div className="mt-3 sm:mt-0 sm:ml-3">
                <a
                  href="/about"
                  className="myButton"
                >
                  Tentang Kami
                </a>
              </div>
            </div>
          </div>

          {/* Gambar hero */}
          <div className="lg:inset-y-0 lg:right-0 lg:w-1/2 my-4 flex lg:justify-end justify-center">
            <img
              className="rounded-xl w-auto h-full object-cover flex justify-center"
              src={hero} // bisa diganti gambar gedung RS Sitanala
              alt="Gedung RSUP Dr. Sitanala Tangerang"
            />
          </div>
        </div>
      </div>
    </Fade>

  )
}

export default Header