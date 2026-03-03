import {
  FaFacebookF,
  FaInstagram,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaTiktok,
} from "react-icons/fa";
import Logoblan from "../assets/img/logo/LOGO NUEVO PRINTTER SIN FONDO.png";
import { HashLink } from "react-router-hash-link";

const Footer = () => {
  // Datos estructurados JSON-LD
  const jsonLdData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Printter Studios",
    url: "https://www.printterestudio.com",
    logo: "https://www.printterestudio.com/logo.png",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+52 983 311 0283",
      contactType: "Customer Service",
      areaServed: "MX",
      availableLanguage: "Spanish",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Cancún, Quintana Roo",
      addressLocality: "Cancún",
      addressRegion: "Quintana Roo",
      postalCode: "77500",
      addressCountry: "MX",
    },
  };

  return (
    <>
      {/* Datos estructurados JSON-LD */}
      <script type="application/ld+json">{JSON.stringify(jsonLdData)}</script>

      {/* Open Graph Meta Tags */}
      <meta
        property="og:title"
        content="Printter Studios - Creando experiencias únicas"
      />
      <meta
        property="og:description"
        content="Ofrecemos productos personalizados de alta calidad para regalar y sorprender."
      />
      <meta
        property="og:image"
        content="https://www.printterestudio.com/imagen-de-ejemplo.jpg"
      />
      <meta property="og:url" content="https://www.printterestudio.com" />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Printter Studios" />

      <footer className="bg-black text-white py-10 px-8 shadow-lg bottom-0 left-0 w-full z-50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Sección 1: Logo y descripción */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <img
              src={Logoblan}
              alt="Printter Studios"
              className="w-60 h-auto mb-3"
              loading="lazy" // Optimización de carga de imágenes
            />
            <p className="text-gray-300 leading-relaxed">
              "Tu marca, tu esencia"
            </p>
          </div>

          {/* Sección 2: Enlaces de navegación */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-lg font-semibold mb-4 text-white border-b-2 border-white pb-1">
              Enlaces Rápidos
            </h3>
            <ul className="space-y-3 text-gray-300">
              <li>
                <HashLink
                  to="/#nosotros"
                  smooth
                  className="hover:text-white transition duration-300"
                >
                  ¿Quiénes somos?
                </HashLink>
              </li>
              <li>
                <a
                  href="/social"
                  className="hover:text-white transition duration-300"
                >
                  Social
                </a>
              </li>
              <li>
                <a
                  href="/Corporative"
                  className="hover:text-white transition duration-300"
                >
                  Corporativo
                </a>
              </li>
              <li>
                <a
                  href="/Textile"
                  className="hover:text-white transition duration-300"
                >
                  Textil
                </a>
              </li>
              <li>
                <a
                  href="/Privacy_Policy"
                  className="hover:text-white transition duration-300"
                >
                  Aviso de privacidad
                </a>
              </li>
            </ul>
          </div>

          {/* Sección 3: Contacto */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-lg font-semibold mb-4 text-white border-b-2 border-white pb-1">
              Contacto
            </h3>
            <p className="flex items-center text-gray-300 mb-2">
              <FaMapMarkerAlt className="mr-2 text-lg" /> Cancún, Mexico
            </p>
            <p className="flex items-center text-gray-300 mb-2">
              <FaPhone className="mr-2 text-lg" />
              <a href="tel:+9833110283" className="hover:underline">
                +983 311 0283
              </a>
            </p>
            <p className="flex items-center text-gray-300">
              <FaEnvelope className="mr-2 text-lg" />
              <a
                href="mailto:ventas.1@printterestudio.com"
                className="hover:underline"
                aria-label="Enviar un correo a ventas"
              >
                ventas.1@printterestudio.com
              </a>
            </p>
          </div>
        </div>

        {/* Línea divisoria */}
        <div className="h-2 bg-gradient-to-r from-[#00aeef] via-[#ec008c] to-[#fff200] my-8 rounded-full"></div>

        {/* Sección de redes sociales */}
        <div className="flex justify-center space-x-6">
          <a
            href="https://www.facebook.com/printterestudio"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-white text-3xl transition-transform transform hover:scale-110"
            aria-label="Facebook"
          >
            <FaFacebookF />
          </a>
          <a
            href="https://www.instagram.com/printterestudio/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-white text-3xl transition-transform transform hover:scale-110"
            aria-label="Instagram"
          >
            <FaInstagram />
          </a>
          <a
            href="https://www.tiktok.com/@printter.estudio"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-white text-3xl transition-transform transform hover:scale-110"
            aria-label="TikTok"
          >
            <FaTiktok />
          </a>
        </div>

        {/* Derechos reservados */}
        <p className="text-center text-white text-gray-400 text-sm mt-6">
          © {new Date().getFullYear()} Printter Estudio. Todos los derechos
          reservados.
        </p>
      </footer>
    </>
  );
};

export default Footer;
