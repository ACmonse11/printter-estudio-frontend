import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Logo from "../assets/img/LOGO-BCO (1).png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation(); // Hook para obtener la ubicación actual

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-black bg-opacity-90 text-white py-3 px-6 flex justify-between items-center shadow-xl fixed top-0 left-0 w-full z-50">
      {/* Logo */}
      <div className="text-2xl font-semibold">
        <Link to="/" className="hover:opacity-80 transition-opacity duration-300">
          <img
            src={Logo}
            alt="Logo de Printter"
            className="w-28 h-auto transition-transform transform hover:scale-110 animate__animated animate__fadeIn animate__delay-1s shadow-md"
          />
        </Link>
      </div>

      {/* Menú Hamburguesa en dispositivos pequeños */}
      <div className="lg:hidden">
        <button
          onClick={toggleMenu}
          className="text-white focus:outline-none"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-8 h-8">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
        </button>
      </div>

      {/* Enlaces de navegación (se ocultan en dispositivos pequeños) */}
      <ul className={`lg:flex space-x-6 ${isOpen ? 'block' : 'hidden'} lg:block`}>
        <li>
          <Link
            to="/"
            className={`transition-all duration-300 text-lg px-4 py-2 rounded-md ${
              isActive("/") ? "text-teal-300 border-b-2 border-teal-300" : "text-white hover:text-teal-300"
            }`}
          >
            Inicio
          </Link>
        </li>
        <li>
          <Link
            to="#productos"
            className={`transition-all duration-300 text-lg px-4 py-2 rounded-md ${
              isActive("#productos") ? "text-teal-300 border-b-2 border-teal-300" : "text-white hover:text-teal-300"
            }`}
          >
            Secciones
          </Link>
        </li>
        <li>
          <Link
            to="#services"
            className={`transition-all duration-300 text-lg px-4 py-2 rounded-md ${
              isActive("#services") ? "text-teal-300 border-b-2 border-teal-300" : "text-white hover:text-teal-300"
            }`}
          >
            Servicios
          </Link>
        </li>
        <li>
          <Link
            to="/contact"
            className={`transition-all duration-300 text-lg px-4 py-2 rounded-md ${
              isActive("/contact") ? "text-teal-300 border-b-2 border-teal-300" : "text-white hover:text-teal-300"
            }`}
          >
            Contacto
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
