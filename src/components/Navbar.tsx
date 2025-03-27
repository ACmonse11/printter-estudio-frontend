import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Logo from "../assets/img/LOGO-BCO (1).png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation(); // Obtener la ubicación actual

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navbarColors: Record<string, string> = {
    "/social": "bg-[#ccbab1]",
    "/corporative":"bg-[#000000]",
    "/Textile": "bg-[#5b4e4f]",
  };

  const navbarClass = navbarColors[location.pathname] || "bg-black bg-opacity-90";

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className={`${navbarClass} text-white py-3 px-6 flex justify-between items-center shadow-xl fixed top-0 left-0 w-full z-50 transition-colors duration-300`}>
      {/* Logo */}
      <div className="text-2xl font-semibold">
        <Link to="/" className="hover:opacity-80 transition-opacity duration-300">
          <img
            src={Logo}
            alt="Logo de Printter"
            className="w-28 h-auto transition-transform transform hover:scale-110"
          />
        </Link>
      </div>

      {/* Menú Hamburguesa en dispositivos pequeños */}
      <div className="lg:hidden">
        <button onClick={toggleMenu} className="text-white focus:outline-none">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-8 h-8">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
        </button>
      </div>

      {/* Enlaces de navegación */}
      <ul className={`lg:flex space-x-6 ${isOpen ? "block" : "hidden"} lg:block`}>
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
            to="/social"
            className={`transition-all duration-300 text-lg px-4 py-2 rounded-md ${
              isActive("/social") ? "text-white" : "text-white hover:text-teal-300"
            }`}
          >
            Social
          </Link>
        </li>
        <li>
          <Link
            to="/corporative"
            className={`transition-all duration-300 text-lg px-4 py-2 rounded-md ${
              isActive("/corporativo") ? "text-teal-300 border-teal-300" : "text-white hover:text-teal-300"
            }`}
          >
            Corporativo
          </Link>
        </li>
        <li>
          <Link
            to="/Textile"
            className={`transition-all duration-300 text-lg px-4 py-2 rounded-md ${
              isActive("/textil") ? "text-teal-300 border-teal-300" : "text-white hover:text-teal-300"
            }`}
          >
            Textil
          </Link>
        </li>
        <li>
          <Link
            to="/"
            className={`transition-all duration-300 text-lg px-4 py-2 rounded-md ${
              isActive("/textil") ? "text-teal-300 border-teal-300" : "text-white hover:text-teal-300"
            }`}
          >
            Política de Privacidad
          </Link>
        </li>

      </ul>
    </nav>
  );
};

export default Navbar;
