import React, { useState, useEffect } from "react";
import Fade from "react-reveal/Fade";

// Assets
import HeroImage from "../../images/direksi.jpg";
import Image1 from "../../images/gempa.jpg";
import Image4 from "../../images/OIP.jpg";
import Image2 from "../../images/isirs.jpg";
import Image3 from "../../images/edp.jpg";
import Image5 from "../../images/igd.jpg";
import Image6 from "../../images/mcu.jpg";
import Image7 from "../../images/poliklinik.png";

const FeatureSection = () => {
  const images = [Image1, Image2, Image3, HeroImage];
  const [currentImage, setCurrentImage] = useState(0);

  // Ganti gambar otomatis setiap 5 detik
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="max-w-7xl mx-auto mt-[200px]">
      {/* 🔹 Gambar berjalan otomatis (auto-slide) */}
      <div className="relative mt-10 w-full h-64 sm:h-80 md:h-96 rounded-xl overflow-hidden shadow-lg">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`Slide ${index + 1}`}
            className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-1000 ${
              index === currentImage ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        {/* Indikator bulatan */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {images.map((_, index) => (
            <span
              key={index}
              className={`w-3 h-3 rounded-full ${
                index === currentImage ? "bg-cyan-600" : "bg-gray-300"
              }`}
            ></span>
          ))}
        </div>
      </div>

      {/* 🔹 Tentang Kami */}
      <div className="max-w-7xl mx-auto lg:px-8 md:px-3">
        <div className="mx-auto max-w-7xl px-4 sm:mt-10 sm:px-6 md:mt-10 lg:mt-10 lg:px-0 xl:mt-10 flex flex-col lg:flex-row gap-8 items-center">
          {/* Gambar Rumah Sakit */}
          <div className="lg:w-1/2 my-4">
            <img
              className="rounded-xl h-64 w-full object-cover sm:h-80 md:h-96 lg:h-full"
              src={HeroImage}
              alt="RS Dr. Sitanala Tangerang"
            />
          </div>

          {/* Teks Deskripsi */}
          <div className="lg:w-1/2 sm:text-center lg:text-left flex flex-col justify-center">
            <h2 className="text-gray-800 text-3xl font-semibold tracking-wide">
              Tentang Kami
            </h2>
            <p className="mt-4 text-gray-600 text-lg sm:max-w-xl md:text-xl lg:mr-0 leading-relaxed">
              Pada Tahun 1951 departemen Kesehatan RI mendirikan “Rumah Sakit Sewan” 
              yang merupakan pemindahan dari Leprosarium Lenteng Agung Sewan terletak 
              di Desa Karangsari Kampung Sewan Tangerang dengan Luas + 54 hektar Pada 
              tanggal 20 Juli 1951: Rumah Sakit Sewan diresmikan oleh Ny.Rahmi Hatta 
              selaku Ibu Wakil Presiden RI Pertam dan pada tahun 1962 Rumah Sakit Sewan 
              dirubah namanya menjadi “Pusat Rehabilitasi Sitanala” oleh Menteri Kesehatan RI 
              saat itu Prof. Dr. Satrio, untuk menghargai jasa seseorang dokter yang pertama kali 
              menangani penderita kusta, dan pada tahun1978 Selanjutnya “Pusat Rehabilitasi Sitanala” menjadi 
              “RSK. Dr. Sitanala Tangerang” dengan Keputusan Menteri Kesehatan Nomor 140, Tahun 1978. RSK. Dr. Sitanala 
              merupakan Unit Pelaksanaan Teknis (UPT) dilingkungan Depkes RI. dan berada dibawah tanggung jawab langsung 
              kepada Direktorat Jenderal Pelayanan Medik. Dengan perkembangannya zaman pada tahun 2009 RSK. Dr. Sitanala 
              Tangerang ditetapkan menjadi Rumah Sakit Khusus Kelas A, berdasarkan Keputusan Menteri Kesehatan RI No. 199/MENKES/III/2009, tanggal 16 Maret 2009. 
            </p>

            <div className="mt-8 flex flex-col sm:flex-row sm:justify-center lg:justify-start gap-4">
              {/* <a
                href="tel:+62215543210"
                className="myButton"
              >
                Hubungi Kami
              </a> */}
              <a
                href="/gallery"
                className="myButton"
              >
                Lihat Gallery
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 🔹 Layanan Unggulan */}
      <Fade bottom cascade>
        <div className="mt-10 flex flex-row xxs:flex-col xs:flex-col sm:flex-row">
          <div className="w-2/6 bg-gradient-to-r from-cyan-400 to-teal-500 p-8 rounded-xl m-5 xxs:w-full xs:w-full sm:w-2/6">
            <span className="text-black font-semibold font-montserrat text-4xl">
              LAYANAN UNGGULAN
            </span>
            <div className="mt-5">
              <div>
                <p className="text-black text-2xl">Pelayanan Kesehatan Paru</p>
                <p className="text-black opacity-80 text-sm">
                  Menjadi pusat rujukan nasional untuk penanganan penyakit paru dan TBC.
                </p>
              </div>
              <div className="mt-5">
                <p className="text-black text-2xl">Rehabilitasi Medik</p>
                <p className="text-black opacity-80 text-sm">
                  Menunjang pemulihan pasien melalui layanan terapi dan latihan fisik profesional.
                </p>
              </div>
              <div className="mt-5">
                <p className="text-black text-2xl">Rawat Inap & Rawat Jalan</p>
                <p className="text-black opacity-80 text-sm">
                  Dilengkapi fasilitas modern dan tenaga medis berpengalaman untuk kenyamanan pasien.
                </p>
              </div>
            </div>
          </div>

          <div className="w-4/6 bg-white p-8 rounded-xl m-5 xxs:w-full xs:w-full sm:w-4/6">
            <h2 className="text-teal-600 text-4xl">
              Meningkatkan Kesehatan, Memberikan Harapan
            </h2>
            <p className="mt-10 text-gray-700 opacity-80">
              RSUP Dr. Sitanala Tangerang adalah rumah sakit rujukan nasional yang berfokus pada
              pelayanan, pendidikan, dan penelitian di bidang kesehatan paru. Dengan tenaga medis
              profesional, fasilitas lengkap, dan komitmen terhadap mutu layanan, kami hadir untuk
              memberikan harapan dan meningkatkan kualitas hidup masyarakat.
            </p>

            {/* Gambar di bawah teks */}
            <div className="mt-12 flex justify-center">
              <img
                src={Image4}
                alt="RSUP Dr. Sitanala Tangerang"
                className="rounded-xl shadow-lg w-full max-w-sm h-48 object-cover"
              />
            </div>

          </div>

        </div>
      </Fade>

      {/* 🔹 Tentang Sistem */}
      <div className="mt-10 px-8">
        <h2 className="text-black text-4xl font-semibold opacity-70">
          TENTANG SISTEM KAMI
        </h2>
        <h3 className="text-black text-6xl font-bold bg-gradient-to-r from-sky-400 to-cyan-500 text-transparent bg-clip-text">
          Sistem Informasi RS Dr. Sitanala
        </h3>
        <p className="text-black opacity-70 font-normal mt-3 text-lg">
          Website resmi RS Dr. Sitanala Tangerang dibangun menggunakan teknologi modern
          berbasis React dan Tailwind CSS, menghadirkan tampilan yang cepat, responsif,
          dan mudah digunakan. Melalui platform digital ini, masyarakat dapat dengan
          mudah memperoleh informasi seputar layanan kesehatan, jadwal dokter, dan
          fasilitas yang tersedia di rumah sakit kami.
        </p>
      </div>

      {/* 🔹 Sistem Informasi */}
      <div className="mt-10 px-8">
        <h2 className="text-black text-4xl font-semibold opacity-70">
          SISTEM INFORMASI
        </h2>
        <h3 className="text-black text-6xl font-bold bg-gradient-to-r from-sky-400 to-cyan-500 text-transparent bg-clip-text">
          Digitalisasi Pelayanan Kesehatan
        </h3>
        <p className="text-black opacity-70 font-normal mt-3 text-lg">
          RS Dr. Sitanala Tangerang berkomitmen menghadirkan layanan kesehatan yang
          terintegrasi dengan teknologi digital. Melalui sistem informasi berbasis web,
          pasien dapat melakukan pendaftaran online, melihat jadwal dokter, serta
          mengakses hasil pemeriksaan dengan cepat dan aman.
        </p>
      </div>

      {/* 🔹 Statistik Bawah */}
      <Fade bottom cascade>
        <div className="mt-10 flex flex-wrap justify-center text-center">
      {/* 🔹 Kotak 1 */}
      <div className="w-72 bg-gradient-to-r from-sky-400 to-cyan-500 p-8 rounded-xl m-5 hover:bg-white hover:text-black transition-all duration-300">
        <img
          src={Image5}
          alt="Pelayanan Gawat Darurat"
          className="w-16 h-16 mx-auto mb-4"
        />
        <h3 className="text-black text-2xl font-semibold">24/7</h3>
        <h4 className="mt-4 text-black opacity-70 text-lg">Pelayanan Gawat Darurat</h4>
      </div>

            {/* 🔹 Kotak 2 */}
            <div className="w-72 bg-gradient-to-r from-sky-400 to-teal-500 p-8 rounded-xl m-5 hover:bg-white hover:text-black transition-all duration-300">
              <img
                src={Image6}
                alt="Tenaga Medis Profesional"
                className="w-16 h-16 mx-auto mb-4"
              />
              <h3 className="text-black text-2xl font-semibold">250+</h3>
              <h4 className="mt-4 text-black opacity-70 text-lg">Pelayanan Medical Checkup</h4>
            </div>

            {/* 🔹 Kotak 3 */}
            <div className="w-72 bg-gradient-to-r from-cyan-500 to-emerald-500 p-8 rounded-xl m-5 hover:bg-white hover:text-black transition-all duration-300">
              <img
                src={Image7}
                alt="Pasien Terlayani"
                className="w-16 h-16 mx-auto mb-4"
              />
              <h3 className="text-black text-2xl font-semibold">1000+</h3>
              <h4 className="mt-4 text-black opacity-70 text-lg">Pelayanan Poliklinik</h4>
            </div>
          </div>

      </Fade>
    </div>
  );
};

export default FeatureSection;
