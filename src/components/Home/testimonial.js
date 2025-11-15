import React, { useState, useEffect } from "react";
import Fade from "react-reveal/Fade";

// 🔹 Import gambar dokter
import Dokter1 from "../../images/dr_dina.jpg";
import Dokter2 from "../../images/dr_era.jpg";
import Dokter3 from "../../images/dr_erika.jpg";
import Dokter4 from "../../images/dr_ajiantoro.jpg";

const TestimonialCard = () => {
  const doctors = [
    { image: Dokter1, name: "dr. Dina Hudiana, Sp.Saraf", spesialis: "Spesialis Saraf" },
    { image: Dokter2, name: "dr. Era Medina, Sp.Penyakit Dalam", spesialis: "Spesialis Penyakit Dalam" },
    { image: Dokter3, name: "dr. Erika", spesialis: "Medical Checkup" },
    { image: Dokter4, name: "dr. Ajiantoro, Sp.Orthopedi", spesialis: "Spesialis Orthopedi" },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const doctorsPerSlide = 3;
  const totalSlides = Math.ceil(doctors.length / doctorsPerSlide);

  // 🔹 Auto slide tiap 5 detik
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalSlides);
    }, 5000);
    return () => clearInterval(interval);
  }, [totalSlides]);

  return (
    <div className="w-full bg-cyan-400 py-16 overflow-hidden">
      <Fade bottom>
        {/* Judul */}
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold text-white">Dokter Spesialis</h2>
          <p className="text-white mt-2">RSUP Dr. Sitanala Tangerang</p>
        </div>

        {/* Carousel Wrapper */}
        <div className="relative max-w-7xl mx-auto">
          <div
  className="flex transition-transform duration-700 ease-in-out justify-center"
  style={{
    transform: `translateX(calc(-${currentIndex * 100}% + 25.66%))`,
    width: `${totalSlides * 100}%`,
  }}
>

            {/* Setiap slide */}
            {Array.from({ length: totalSlides }).map((_, slideIndex) => {
              const startIndex = slideIndex * doctorsPerSlide;
              const slideDoctors = doctors.slice(startIndex, startIndex + doctorsPerSlide);

              return (
                <div key={slideIndex} className="w-full flex justify-center gap-10 flex-shrink-0">
                  {slideDoctors.map((dokter, index) => (
                    <div
                      key={index}
                      className="flex flex-col items-center bg-white/20 p-6 rounded-2xl shadow-lg w-64 backdrop-blur-sm"
                    >
                      <img
                        src={dokter.image}
                        alt={dokter.name}
                        className="w-40 h-40 object-cover rounded-full border-4 border-white shadow-md"
                      />
                      <h3 className="mt-6 text-lg font-semibold text-white text-center">{dokter.name}</h3>
                      <p className="text-white text-sm opacity-90 text-center">{dokter.spesialis}</p>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>

          {/* Tombol Navigasi */}
          <button
            onClick={() => setCurrentIndex((prev) => (prev === 0 ? totalSlides - 1 : prev - 1))}
            className="absolute top-1/2 left-5 transform -translate-y-1/2 bg-white text-cyan-600 px-4 py-2 rounded-full shadow hover:bg-gray-100 transition"
          >
            ❮
          </button>
          <button
            onClick={() => setCurrentIndex((prev) => (prev + 1) % totalSlides)}
            className="absolute top-1/2 right-5 transform -translate-y-1/2 bg-white text-cyan-600 px-4 py-2 rounded-full shadow hover:bg-gray-100 transition"
          >
            ❯
          </button>

          {/* Indikator Bulatan */}
          <div className="flex justify-center mt-8 space-x-2">
            {Array.from({ length: totalSlides }).map((_, index) => (
              <span
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full cursor-pointer ${
                  index === currentIndex ? "bg-white" : "bg-cyan-700"
                }`}
              ></span>
            ))}
          </div>
        </div>
      </Fade>
    </div>
  );
};

export default TestimonialCard;
