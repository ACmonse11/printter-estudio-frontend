import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import logne from "../assets/img/logo/blacklogo.png";
import Footer from "../components/Footer";
import {
  FaTshirt,
  FaStamp,
  FaPaintBrush,
  FaBorderStyle,
  FaLyft,
  FaCut,
  FaBook,
  FaLightbulb,
} from "react-icons/fa";

// Fondos de imágenes
import nosotros from "../assets/img/sections/3.svg";
import mision from "../assets/img/sections/2.svg";
import vision from "../assets/img/sections/4.svg";
import butsocial from "../assets/img/sections/buttonimagesoc.png";
import butcorp from "../assets/img/sections/buttonimagecor.png";
import buttex from "../assets/img/sections/buttonimagetext.png";

// Array de técnicas y servicios
const techniques = [
  {
    name: "Sublimación",
    icon: <FaPaintBrush className="text-5xl text-black" />,
  },
  { name: "Estampado", icon: <FaStamp className="text-5xl text-black" /> },
  { name: "Serigrafía", icon: <FaTshirt className="text-5xl text-black" /> },
  { name: "Bordado", icon: <FaBorderStyle className="text-5xl text-black" /> },
  { name: "Grabado Láser", icon: <FaLyft className="text-5xl text-black" /> },
  { name: "Corte CO2 y CNC", icon: <FaCut className="text-5xl text-black" /> },
  {
    name: "Papelería Social & Corporativa",
    icon: <FaBook className="text-5xl text-black" />,
  },
  {
    name: "Resina Epóxica",
    icon: <FaLightbulb className="text-5xl text-black" />,
  },
];

const services = [
  {
    title: "Corporativo",
    text: "Productos como estrategia para mejorar la relación y experiencia con tus clientes, proveedores y/o invitados.",
    link: "/corporative",
    img: butcorp,
  },
  {
    title: "Textil",
    text: "Productos de diferentes tejidos y destinados para diferentes usos.",
    link: "/Textile",
    img: buttex,
  },
  {
    title: "Social",
    text: "Productos ideales para hacer de tu regalo algo inolvidable.",
    link: "/social",
    img: butsocial,
  },

 
];

const sections = [
  {
    id: "nosotros",
    title: "¿Quiénes somos?",
    text: "Creamos experiencias únicas personalizando cada detalle con la identidad de tu marca o evento, con el cuidado para poder comunicar el mensaje que buscas expresar.",
    img: nosotros,
    reverse: false,
  },
  {
    id: "mision",
    title: "Nuestra Misión",
    text: "Comercializar y fabricar los más innovadores artículos promocionales, personalizados con la marca y la información solicitada de nuestros clientes; cumpliendo en puntualidad, calidad y precio.",
    img: mision,
    reverse: true,
  },
  {
    id: "vision",
    title: "Nuestra Visión",
    text: "Incrementar a corto plazo la rentabilidad de nuestra empresa, siendo reconocidos en el medio por la preferencia y satisfacción de nuestros clientes, explorando nuevos mercados y atendiéndolos por segmentos.",
    img: vision,
    reverse: false,
  },
];

const ServicesSection = () => {
  const handleLinkClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Sección del logo y presentación */}
      <section className="py-16 bg-gray-50 text-center">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex justify-center mb-8">
            <img
              src={logne}
              alt="Printter Studios logo"
              className="w-48 md:w-56 lg:w-64"
              loading="lazy"
            />
          </div>
          <h2 className="text-5xl font-bold text-black">"Tu marca, tu esencia"</h2>
          <p className="text-lg text-gray-600 mt-4 max-w-3xl mx-auto leading-relaxed">
          Nuestros Servicios
          </p>
        </div>
      </section>

      {/* Sección de Servicios */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map(({ title, text, link, img }, index) => (
            <motion.div
              key={index}
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              whileHover={{ scale: 1.05 }}
              className="relative bg-white p-8 rounded-lg shadow-lg border-l-8 border-[#000000] text-center hover:shadow-2xl transition-all overflow-hidden"
            >
              <Link to={link} onClick={handleLinkClick} className="block">
                <h3 className="text-3xl font-semibold text-gray-900 mb-4">
                  {title}
                </h3>
                <p className="text-gray-700 mb-4 leading-relaxed">{text}</p>
                <motion.div
                  className="opacity-0 absolute inset-0 flex items-center justify-center bg-black bg-opacity-70 transition-opacity"
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                >
                  <motion.img
                    src={img}
                    alt={`Imagen de servicio ${title}`}
                    className="w-full h-full object-cover rounded-lg"
                    initial={{ scale: 1 }}
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                    loading="lazy"
                  />
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Sección Informativa alternando texto e imagen */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          {sections.map(({ id, title, text, img, reverse }, index) => (
            <div
              key={index}
              id={id}
              className={`flex flex-col lg:flex-row ${
                reverse ? "lg:flex-row-reverse" : ""
              } items-center justify-center my-16 shadow-lg rounded-lg`}
            >
              {/* Contenedor del texto y la imagen con box-shadow */}
              <div className="lg:w-1/2 text-center px-6 py-8">
                <h3 className="text-3xl font-semibold text-gray-900 mb-4">
                  {title}
                </h3>
                <p className="text-gray-700 mb-4">{text}</p>
              </div>

              {/* Imagen */}
              <div className="lg:w-1/2 overflow-hidden rounded-lg shadow-lg">
                <motion.img
                  src={img}
                  alt={title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  initial={{ scale: 1 }}
                  animate={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sección de Técnicas */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-5xl font-bold text-black mb-10">Técnicas</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {techniques.map(({ name, icon }, index) => (
              <div
                key={index}
                className="flex flex-col items-center bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-all"
              >
                {icon}
                <h3 className="text-xl font-semibold text-gray-800 mt-4">
                  {name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default ServicesSection;
