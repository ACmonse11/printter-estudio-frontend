import { FaFacebookF, FaInstagram, FaTwitter, FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import Logoblan from "../assets/img/LOGO-BCO (1).png";

const Footer = () => {
  return (
    <footer className="bg-black bg-opacity-90 text-white py-10 px-6 shadow-xl bottom-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Sección 1: Logo y descripción */}
        <div className="flex flex-col items-center md:items-start">
          <img src={Logoblan} alt="Printter Studios" className="w-32 h-auto mb-4 transition-transform transform hover:scale-110 shadow-md" />
          <p className="text-gray-400 text-center md:text-left">
            Creando experiencias únicas con nuestros productos personalizados.
          </p>
        </div>

        {/* Sección 2: Enlaces de navegación */}
        <div className="flex flex-col items-center md:items-start">
          <h3 className="text-lg font-bold mb-3 text-gray-200">Enlaces Rápidos</h3>
          <ul className="space-y-2 text-gray-400">
            <li><a href="#nosotros" className="hover:text-white transition-colors">Sobre Nosotros</a></li>
            <li><a href="/Social" className="hover:text-white transition-colors">Social</a></li>
            <li><a href="/Corporative" className="hover:text-white transition-colors">Corporativo</a></li>
            <li><a href="/Textile" className="hover:text-white transition-colors">Textil</a></li>
          </ul>
        </div>

        {/* Sección 3: Contacto */}
        <div className="flex flex-col items-center md:items-start">
          <h3 className="text-lg font-bold mb-3 text-gray-200">Contacto</h3>
          <p className="flex items-center text-gray-400"><FaMapMarkerAlt className="mr-2" /> CDMX, México</p>
          <p className="flex items-center text-gray-400"><FaPhone className="mr-2" /> +52 55 1234 5678</p>
          <p className="flex items-center text-gray-400"><FaEnvelope className="mr-2" /> contacto@printter.com</p>
        </div>
      </div>

      {/* Línea divisoria */}
      <div className="border-t border-gray-700 my-6"></div>

      {/* Sección de redes sociales */}
      <div className="flex justify-center space-x-6">
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white text-2xl transition">
          <FaFacebookF />
        </a>
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white text-2xl transition">
          <FaInstagram />
        </a>
        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white text-2xl transition">
          <FaTwitter />
        </a>
      </div>

      {/* Derechos reservados */}
      <p className="text-center text-gray-500 text-sm mt-6">
        © {new Date().getFullYear()} Printter Studios. Todos los derechos reservados.
      </p>
    </footer>
  );
};

export default Footer;
