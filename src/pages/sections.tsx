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
//fondos de nosotros, misión y visión
import nosotros from "../assets/img/texttil/textitulips.png";
import mision from "../assets/img/social/socialtulips.png";
import vision from "../assets/img/corporative/corpotulips.png";

//fondos de botones
import butsocial from "../assets/img/social/buttonimage.png";
import butcorp from "../assets/img/corporative/buttonimage.png";
import buttex from "../assets/img/texttil/buttonimage.jpg";

const techniques = [
  {
    name: "Sublimación",
    icon: <FaPaintBrush className="text-5xl text-[#5b4e4f]" />,
  },
  { name: "Estampado", icon: <FaStamp className="text-5xl text-[#5b4e4f]" /> },
  {
    name: "Serigrafía",
    icon: <FaTshirt className="text-5xl text-[#5b4e4f]" />,
  },
  {
    name: "Bordado",
    icon: <FaBorderStyle className="text-5xl text-[#5b4e4f]" />,
  },
  {
    name: "Grabado Láser",
    icon: <FaLyft className="text-5xl text-[#5b4e4f]" />,
  },
  {
    name: "Corte CO2 y CNC",
    icon: <FaCut className="text-5xl text-[#5b4e4f]" />,
  },
  {
    name: "Papelería Social & Corporativa",
    icon: <FaBook className="text-5xl text-[#5b4e4f]" />,
  },
  {
    name: "Resina Epóxica",
    icon: <FaLightbulb className="text-5xl text-[#5b4e4f]" />,
  },
];

const ServicesSection = () => {
  return (
    <>
      {/* Sección del logo y presentación */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto text-center px-6">
          <div className="flex justify-center mb-8">
            <img
              src={logne}
              alt="Printter-Studios"
              className="w-48 md:w-56 lg:w-64"
            />
          </div>
          <h2 className="text-5xl font-bold text-gray-900">
            Nuestros Servicios
          </h2>
          <p className="text-lg text-gray-600 mt-4 max-w-3xl mx-auto leading-relaxed">
            Soluciones personalizadas en diversas áreas para cubrir todas tus
            necesidades.
          </p>
        </div>
      </div>

      {/* Sección de Servicios */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {[
            {
              title: "Social",
              text: "Productos ideales para un regalo inolvidables.",
              link: "/social",
              img: butsocial,
            },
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
          ].map((service, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="relative bg-white p-8 rounded-lg shadow-lg border-l-8 border-[#000000] text-center hover:shadow-2xl transition-all overflow-hidden"
            >
              <Link to={service.link} className="block">
                <h3 className="text-3xl font-semibold text-gray-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  {service.text}
                </p>
                <motion.div
                  className="opacity-0 absolute inset-0 flex items-center justify-center bg-black bg-opacity-70 transition-opacity"
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                >
                  <motion.img
                    src={service.img}
                    alt={service.title}
                    className="w-full h-full object-cover rounded-lg"
                    initial={{ scale: 1 }}
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
      {/* Sección Informativa alternando texto e imagen */}
      {[
        {
          id: "nosotros",
          title: "¿Quiénes somos?",
          text: "Creamos experiencias únicas personalizando cada detalle con la identidad de tu marca o evento, con el cuidado para poder comunicar el mensaje que buscas expresar.",
          img: nosotros,
          reverse: false, // Imagen a la derecha
        },
        {
          id: "mision",
          title: "Nuestra Misión",
          text: "Comercializar y fabricar los más innovadores artículos promocionales, personalizados con la marca y la información solicitada de nuestros clientes; cumpliendo en puntualidad, calidad y precio.",
          img: mision,
          reverse: true, // Imagen a la izquierda
        },
        {
          id: "vision",
          title: "Nuestra Visión",
          text: "Incrementar a corto plazo la rentabilidad de nuestra empresa, siendo reconocidos en el medio por la preferencia y satisfacción de nuestros clientes, explorando nuevos mercados y atendiéndolos por segmentos.",
          img: vision,
          reverse: false, // Imagen a la derecha
        },
      ].map((section, index) => (
        <div
          key={index}
          id={section.id}
          className={`flex flex-col lg:flex-row ${
            section.reverse ? "lg:flex-row-reverse" : ""
          } items-center justify-center bg-white my-16 shadow-lg rounded-lg max-w-5xl mx-auto`}
        >
          {/* Texto */}
          <div className="lg:w-1/2 flex items-center justify-center p-12">
            <div className="max-w-md text-center">
              <h2 className="text-4xl font-bold mb-6 text-[#5b4e4f]">
                {section.title}
              </h2>
              <p className="text-lg leading-relaxed text-gray-700">
                {section.text}
              </p>
            </div>
          </div>
          {/* Imagen */}
          <div className="lg:w-1/2">
            <img
              src={section.img}
              alt={section.title}
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
        </div>
      ))}

      {/* Sección de Técnicas */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-5xl font-bold text-gray-900 mb-10">Técnicas</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {techniques.map((technique, index) => (
              <div
                key={index}
                className="flex flex-col items-center bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-all"
              >
                {technique.icon}
                <h3 className="text-xl font-semibold text-gray-800 mt-4">
                  {technique.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default ServicesSection;
