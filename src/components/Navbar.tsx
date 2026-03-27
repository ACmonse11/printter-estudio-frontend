import { Link, useLocation } from "react-router-dom";
import Logo from "../assets/img/logo/LOGO NUEVO PRINTTER SIN FONDO.png";

const Navbar = () => {
  const location = useLocation();

  const navbarColors: Record<string, string> = {
    "/Social": "bg-[#ccbab1]",
    "/Corporativo": "bg-[#000000]",
    "/Textil": "bg-[#00aeef]",
    "/displays": "bg-[#54BAAD]",
    "/kits": "bg-[#ec008c]",
    "/tazas": "bg-[#57A161]",
    "/termos": "bg-[#8C469C]",
    "/articulos": "bg-[#fff200]",
    
  };

  const navbarClass = navbarColors[location.pathname] || "bg-black bg-opacity-90";
  const isActive = (path: string) => location.pathname === path;

  const handleLinkClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const NavLink = ({ to, children }: { to: string, children: React.ReactNode }) => (
    <li>
      <Link
        to={to}
        onClick={handleLinkClick}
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
      className={`${navbarClass} text-white py-0 px-6 flex justify-between items-center fixed top-0 left-0 w-full z-50 transition-colors duration-300`}
    >
      {/* Logo */}
      <Link
        to="/"
        onClick={handleLinkClick}
        className="hover:opacity-80 transition-opacity duration-300 block"
      >
        <img
          src={Logo}
          alt="Logo de Printter"
          className="w-28 h-auto transition-transform transform hover:scale-110"
          loading="lazy"
        />
      </Link>

      <ul className="flex space-x-6">
        <NavLink to="/">Inicio</NavLink>
      </ul>
    </nav>
  );
};

export default Navbar;
