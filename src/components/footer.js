import { Link } from "gatsby"
import React from "react"

import logo from "../images/kemenkes.png"

const Footer = () => {
  return (
    <footer className="w-full bg-gradient-to-tr from-[#e0f7fa] via-[#41e2fa] to-[#26c6da] mt-10 shadow-inner">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* ================= KIRI ================= */}
        <div>
          <img
            className="max-h-40 w-auto mb-6 rounded-xl shadow-md mx-auto md:mx-0"
            src={logo}
            alt="RSUP Dr. Sitanala Tangerang"
          />

          <p className="text-black opacity-80 text-sm leading-relaxed">
            <span className="font-semibold">RSUP Dr. Sitanala Tangerang</span>
            <br />
            Rumah sakit rujukan nasional yang berkomitmen memberikan pelayanan
            kesehatan terbaik bagi masyarakat dengan dukungan teknologi dan
            sumber daya manusia profesional.
          </p>

          <div className="mt-6 text-black text-sm space-y-1">
            <p>📍 <span className="opacity-80">Jl. Daan Mogot KM. 23, Tangerang, Banten</span></p>
            <p>☎️ <span className="opacity-80">021-5521234</span></p>
            <p>✉️ <span className="opacity-80">info@sitanala.go.id</span></p>
          </div>

          <p className="text-black font-semibold mt-8 text-sm">
            © {new Date().getFullYear()} RSUP Dr. Sitanala Tangerang. All Rights Reserved.
          </p>
        </div>

        {/* ================= KANAN ================= */}
        <div className="md:text-right text-center">

          {/* Navigasi */}
          <h3 className="text-white font-bold text-2xl mb-4">Navigasi Cepat</h3>
          <ul className="text-lg font-medium space-y-2">
            <li>
              <Link to="/" className="hover:text-white transition-all duration-300">
                Beranda
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-white transition-all duration-300">
                Tentang Kami
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-white transition-all duration-300">
                Layanan
              </Link>
            </li>
            <li>
              <Link to="/gallery" className="hover:text-white transition-all duration-300">
                Galeri
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white transition-all duration-300">
                Kontak
              </Link>
            </li>
          </ul>

          {/* Google Maps */}
          <div className="mt-8 flex justify-center md:justify-end">
            <div className="w-full max-w-md rounded-xl overflow-hidden shadow-lg">
              <iframe
                title="Lokasi RSUP Dr. Sitanala Tangerang"
                src="https://www.google.com/maps?q=RSUP%20Dr.%20Sitanala%20Tangerang&output=embed"
                width="100%"
                height="250"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          {/* Tombol Petunjuk Arah */}
          <div className="mt-3 flex justify-center md:justify-end">
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=RSUP+Dr.+Sitanala+Tangerang"
              target="_blank"
              rel="noreferrer"
              className="inline-block text-sm text-white bg-[#0288d1] px-4 py-2 rounded-lg hover:bg-[#0277bd] transition"
            >
              📍 Klik Disini Maps Lokasi Rsup Dr. Sitanala Tangerang
            </a>
          </div>

        </div>
      </div>
    </footer>
  )
}

export default Footer
