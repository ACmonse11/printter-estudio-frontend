import { Link, useLocation } from "react-router-dom";
import Logo from "../assets/img/logo/whitelogo.png";

const Navbar = () => {
  const location = useLocation();

  // Definir colores para cada ruta
  const navbarColors: Record<string, string> = {
    "/social": "bg-[#ccbab1]",
    "/corporative": "bg-[#000000]",
    "/Textile": "bg-[#5b4e4f]",
  };

  const navbarClass = navbarColors[location.pathname] || "bg-black bg-opacity-90";
  const isActive = (path: string) => location.pathname === path;

  // Componente de enlace reutilizable
  const NavLink = ({ to, children }: { to: string, children: React.ReactNode }) => (
    <li>
      <Link
        to={to}
        className={`block text-lg px-4 py-2 rounded-md transition-all duration-300 ${
          isActive(to)
            ? "text-teal-300 border-b-2 border-teal-300"
            : "text-white hover:text-teal-300"
        }`}
      >
        {children}
      </Link>
    </li>
  );

  return (
    <nav
      className={`${navbarClass} text-white py-3 px-6 flex justify-between items-center shadow-xl fixed top-0 left-0 w-full z-50 transition-colors duration-300`}
    >
      {/* Logo */}
      <Link
        to="/"
        className="hover:opacity-80 transition-opacity duration-300 block"
      >
        <img
          src={Logo}
          alt="Logo de Printter"
          className="w-28 h-auto transition-transform transform hover:scale-110"
          loading="lazy"  // Lazy loading de la imagen
        />
      </Link>

      {/* Enlaces de navegación (sin menú hamburguesa) */}
      <ul className="flex space-x-6">
        <NavLink to="/">Inicio</NavLink>
      </ul>
    </nav>
  );
};

export default Navbar;
