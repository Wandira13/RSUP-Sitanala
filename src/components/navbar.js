import React, { useState } from "react"
import { Link } from "gatsby"

const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(false)

  return (
    <nav className="bg-white fixed w-full top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-3 py-5">
        <div className="flex items-center justify-between h-16">

          {/* Logo di pojok kiri */}
          <div className="flex-shrink-0">
            <Link
              to="/"
              className="text-gradient bg-gradient-to-r from-pink to-purple font-bold text-xl md:text-2xl font-montserrat"
            >
              RSUP Dr. Sitanala Tangerang
            </Link>
          </div>

          {/* Menu utama */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-4">
              <Link
                className="relative after:rounded after:bg-purple after:absolute after:h-0.5 after:w-0 after:bottom-0 after:left-0 hover:after:w-full after:transition-all after:duration-300 text-black  opacity-70 hover:opacity-100 px-3 py-2 rounded-md text-sm font-medium font-montserrat"
                to="/"
              >
                Home
              </Link>
              <Link
                className="relative after:rounded after:bg-purple after:absolute after:h-0.5 after:w-0 after:bottom-0 after:left-0 hover:after:w-full after:transition-all after:duration-300 text-black opacity-70 hover:opacity-100 px-3 py-2 rounded-md text-sm font-medium font-montserrat"
                to="/about"
              >
                About
              </Link>
              <Link
                className="relative after:rounded after:bg-purple after:absolute after:h-0.5 after:w-0 after:bottom-0 after:left-0 hover:after:w-full after:transition-all after:duration-300 text-black opacity-70 hover:opacity-100 px-3 py-2 rounded-md text-sm font-medium font-montserrat"
                to="/gallery"
              >
                Gallery
              </Link>
              <Link
                className="relative after:rounded after:bg-purple after:absolute after:h-0.5 after:w-0 after:bottom-0 after:left-0 hover:after:w-full after:transition-all after:duration-300 text-black opacity-70 hover:opacity-100 px-3 py-2 rounded-md text-sm font-medium font-montserrat"
                to="/blog"
              >
                Blog
              </Link>
              <Link
                className="relative after:rounded after:bg-purple after:absolute after:h-0.5 after:w-0 after:bottom-0 after:left-0 hover:after:w-full after:transition-all after:duration-300 text-black opacity-70 hover:opacity-100 px-3 py-2 rounded-md text-sm font-medium font-montserrat"
                to="/contact"
              >
                Contact
              </Link>

              <a
                href="tel:#"
                className="transition-all duration-500 ease-in-out bg-transparent py-2.5 px-4 text-base font-medium text-center text-black hover:text-white rounded-lg border border-black hover:bg-purple"
              >
                Call Us Now
              </a>
            </div>
          </div>

          {/* Tombol menu mobile */}
          <div className="flex md:hidden">
            <button
              aria-label="Menu"
              onClick={() => setOpenMenu(!openMenu)}
              className="text-gray-800 inline-flex items-center justify-center p-2 rounded-md focus:outline-none"
            >
              <svg
                width="20"
                height="20"
                fill="black"
                className="h-8 w-8"
                viewBox="0 0 1792 1792"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M1664 1344v128q0 26-19 45t-45 19H192q-26 0-45-19t-19-45v-128q0-26 19-45t45-19h1408q26 0 45 19t19 45zm0-512v128q0 26-19 45t-45 19H192q-26 0-45-19t-19-45V832q0-26 19-45t45-19h1408q26 0 45 19t19 45zm0-512v128q0 26-19 45t-45 19H192q-26 0-45-19t-19-45V320q0-26 19-45t45-19h1408q26 0 45 19t19 45z" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Menu Mobile */}
      {openMenu && (
        <div className="transition duration-500 ease-in-out md:hidden bg-white shadow-lg">
          <div className="px-3 pt-2 pb-3 space-y-1">
            {[
              ["Home", "/"],
              ["About", "/about"],
              ["Gallery", "/gallery"],
              ["Blog", "/blog"],
              ["Contact", "/contact"],
            ].map(([label, href]) => (
              <Link
                key={label}
                to={href}
                className="block text-black opacity-70 hover:opacity-100 px-3 py-3 rounded-md text-base font-medium font-montserrat"
              >
                {label}
              </Link>
            ))}
            <a
              href="tel:#"
              className="block text-center bg-purple text-white hover:bg-transparent hover:text-black border border-purple mt-4 px-4 py-3 rounded-md font-medium"
            >
              Call Us Now
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
  