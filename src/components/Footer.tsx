import { FaFacebookF, FaInstagram, FaTwitter, FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import Logoblan from "../assets/img/logo/whitelogo.png";

const Footer = () => {
  return (
    <footer className="bg-[#000000] text-white py-10 px-8 shadow-lg bottom-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        
        {/* Sección 1: Logo y descripción */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <img 
            src={Logoblan} 
            alt="Printter Studios" 
            className="w-36 h-auto mb-4" 
          />
          <p className="text-gray-300 leading-relaxed">
            Creando experiencias únicas con nuestros productos personalizados.
          </p>
        </div>

        {/* Sección 2: Enlaces de navegación */}
        <div className="flex flex-col items-center md:items-start">
          <h3 className="text-lg font-semibold mb-4 text-white border-b-2 border-white pb-1">
            Enlaces Rápidos
          </h3>
          <ul className="space-y-3 text-gray-300">
            <li><a href="/" className="hover:text-white transition duration-300">Sobre Nosotros</a></li>
            <li><a href="/social" className="hover:text-white transition duration-300">Social</a></li>
            <li><a href="/Corporative" className="hover:text-white transition duration-300">Corporativo</a></li>
            <li><a href="/Textile" className="hover:text-white transition duration-300">Textil</a></li>
            <li><a href="/Privacy_Policy" className="hover:text-white transition duration-300">Aviso de privacidad</a></li>
          </ul>
        </div>

        {/* Sección 3: Contacto */}
        <div className="flex flex-col items-center md:items-start">
          <h3 className="text-lg font-semibold mb-4 text-white border-b-2 border-white pb-1">
            Contacto
          </h3>
          <p className="flex items-center text-gray-300 mb-2">
            <FaMapMarkerAlt className="mr-2 text-lg" /> Cancun,Mexico
          </p>
          <p className="flex items-center text-gray-300 mb-2">
            <FaPhone className="mr-2 text-lg" /> +983 311 0283
          </p>
          <p className="flex items-center text-gray-300">
            <FaEnvelope className="mr-2 text-lg" /> 
            <a href="mailto:ventas.1@printterestudio.com" className="hover:underline">
            ventas.1@printterestudio.com
            </a>
          </p>
        </div>
      </div>

      {/* Línea divisoria */}
      <div className="border-t border-gray-500 my-8 opacity-50"></div>

      {/* Sección de redes sociales */}
      <div className="flex justify-center space-x-6">
        <a href="https://www.facebook.com/printterestudio" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white text-2xl transition-transform transform hover:scale-110">
          <FaFacebookF />
        </a>
        <a href="https://www.instagram.com/printterestudio/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white text-2xl transition-transform transform hover:scale-110">
          <FaInstagram />
        </a>
        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white text-2xl transition-transform transform hover:scale-110">
          <FaTwitter />
        </a>
      </div>

      {/* Derechos reservados */}
      <p className="text-center text-white text-gray-400 text-sm mt-6">
        © {new Date().getFullYear()} Printter Studios. Todos los derechos reservados.
      </p>
    </footer>
  );
};

export default Footer;
