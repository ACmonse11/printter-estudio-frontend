import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import logne from "../assets/img/logo/LOGO NUEVO PRINTTER SIN FONDO.png";
import Footer from "../components/Footer";
import valores from "../assets/img/sections/4.svg";

import { FaTshirt, FaStamp, FaBorderStyle, FaBook } from "react-icons/fa";

// Fondos de imágenes
import nosotros from "../assets/img/sections/1.svg";
import mision from "../assets/img/sections/2.svg";
import vision from "../assets/img/sections/3.svg";
import butsocial from "../assets/img/sections/Boton-Social.webp";
import butcorp from "../assets/img/sections/Boton-Coporativo.webp";
import buttex from "../assets/img/sections/Boton-Textil.webp";
import Bordado from "../assets/img/icons/Bordado.svg";
import Serigrafia from "../assets/img/icons/Serigrafia.svg";
import Letreros from "../assets/img/icons/Letreros.svg";
import DTFFuv from "../assets/img/icons/DTFuv.svg";
import Impresiones from "../assets/img/icons/Impresion.svg";
import Vinil from "../assets/img/icons/VinilTextil.svg";
import DTFtextil from "../assets/img/icons/DTFtextil.svg";
import Embalajes from "../assets/img/icons/Embalajes.svg";

import sublimacion from "../assets/img/icons/Sublimacion.svg";
import Laser from "../assets/img/icons/Grabado-Láser.svg";
import Corte from "../assets/img/icons/CorteLaser.svg";
import Resina from "../assets/img/icons/Resina-Epóxica.svg";

// Array de técnicas y servicios
const techniques = [
  {
    name: "Sublimación",
    icon: (
      <img
        src={sublimacion}
        alt="Sublimación"
        className="w-29 h-16 object-contain"
      />
    ),
  },
  { 
    name: "Embalajes y displays personalizados",
    icon: (
      <img  
        src={Embalajes}
        alt="Embalajes"
        className="w-30 h-16 object-contain"
      />
    ),
  },
  { name: "Serigrafía",
    icon: (
      <img
        src={Serigrafia}
        alt="Serigrafía"
        className="w-24 h-16 object-contain"
      />
    ),
  },
  { 
    name: "Bordado",
    icon: (
      <img
        src={Bordado}
        alt="Bordado"
        className="w-24 h16 object-contain"
      />
    ),
   },

  {
    name: "Grabado Láser",
    icon: (
      <img
        src={Laser}
        alt="Grabado Láser"
        className="w-20 h-20 object-contain"
      />
    ),
  },
  {
    name: "Corte Laser",
    icon: (
      <img
        src={Corte}
        alt="Corte Laser"
        className="w-30 h-20 object-contain"
      />
    ),
  },
  {
    name: "Letreros",
    icon: (
      <img
        src={Letreros}
        alt="Letreros"
        className="w- h-20 object-contain"
      />
    ),
  },
  {
    name: "Resina Epóxica",
    icon: (
      <img
        src={Resina}
        alt="Resina Epóxica"
        className="w-30 h-20 object-contain"
      />
    ),
  },
  {
    name: "DTF UV",
    icon: (
      <img
        src={DTFFuv}    
        alt="DTF UV"
        className="w-30 h-20 object-contain"
      />
    ),
  },
  {
    name: "Impresiones Digitales de alta calidad",
    icon: (
      <img
        src={Impresiones}
        alt="Impresiones Digitales de alta calidad"
        className="w-30 h-20 object-contain"
      />
    ),
  },
  {
    name : "Vinil Textil",
    icon: (
      <img
        src={Vinil}
        alt="Vinil Textil"
        className="w-30 h-20 object-contain"
      />
    ),
  },
  {
    name : "DTF Textil",
    icon: (
      <img
        src={DTFtextil}
        alt="DTF Textil"
        className="w-30 h-20 object-contain"
      />
    ),
  }
];

const services = [
  {
    title: "Corporativo",
    text: "Articulos corporativo como estrategia para mejorar la relación y experiencia con tus clientes, proveedores y/o invitados.",
    link: "/Corporativo",
    img: butcorp,
  },
  {
    title: "Textil",
    text: "Articulos corporativos textiles entre otros tejidos y destinados para diferentes usos.",
    link: "/Textil",
    img: buttex,
  },
  {
    title: "Social",
    text: "Souvenirs y obsequios distintivos, ideales para convertir cada detalle en un recuerdo inolvidable.",
    link: "/Social",
    img: butsocial,
  },
];

const sections = [
  {
    id: "nosotros",
    title: "¿Quiénes somos?",
    text: "Somos una empresa especializada en artículos promocionales e impresión personalizada, dedicada a ayudar a marcas, emprendedores y empresas a proyectar una imagen profesional y atractiva. Transformamos ideas en productos que comunican, conectan y dejan huella, ofreciendo calidad, creatividad y atención personalizada en cada proyecto.",
    img: nosotros,
    reverse: false,
  },
  {
    id: "mision",
    title: "Nuestra Misión",
    text: "Brindar soluciones creativas en artículos promocionales e impresión, ofreciendo productos de alta calidad que fortalezcan la identidad y posicionamiento de nuestros clientes, a través de un servicio confiable, eficiente y cercano.",
    img: mision,
    reverse: true,
  },
  {
    id: "vision",
    title: "Nuestra Visión",
    text: "Ser una empresa líder en el sector de artículos publicitarios e impresión en nuestra región, reconocida por nuestra innovación, compromiso, calidad y capacidad de convertir cada idea en una poderosa herramienta de marketing.",
    img: vision,
    reverse: false,
  },
  {
    id: "valores",
    title: "Nuestros Valores",
    text: [
      "Pasión",
      "Compromiso",
      "Calidad",
      "Responsabilidad",
      "Servicio al cliente",
      "Creatividad",
      "Diversidad e inclusión",
    ],
    img: valores,
    reverse: true,
  },
];

const buttonColors: Record<string, string> = {
  Corporativo: "#000000",
  Textil: "#5b4e4f",
  Social: "#ccbab1",
};

const ServicesSection = () => {
  const handleLinkClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Sección del logo y presentación */}

      <div className="w-full h-2 bg-gradient-to-r from-[#00aeef] via-[#ec008c] via-50% to-[#fff200]" />

      <section
        className={`transition-all duration-500 ease-in-out ${
          isSticky
            ? "fixed top-0 left-0 w-full bg-black shadow-md z-50"
            : "bg-black pt-20 pb-12 text-center"
        }`}

      >
        <div
          className={`max-w-6xl mx-auto px-6 flex transition-all duration-500 ease-in-out ${
            isSticky
              ? "flex-row items-center justify-between py-0"
              : "flex-col items-center"
          }`}
        >
          {/* Logo alineado a la esquina izquierda */}
          <a href="#Attendance" className="scroll-mt-50">
            <img
              src={logne}
              alt="Printter Studios logo"
              className={`transition-all duration-500 ease-in-out ${
                isSticky
                  ? "w-32 md:w-40 lg:w-48 ml-0"
                  : "w-56 md:w-64 lg:w-[25rem] mb-6"
              }`}
              loading="lazy"
            />
          </a>

          {/* Texto alineado a la esquina derecha */}
          <h2
            className={`text-2xl font-bold text-white transition-all duration-500 ease-in-out ${
              isSticky ? "text-right ml-auto" : "text-center"
            }`}
          >
            "Tu marca, tu esencia"
          </h2>
        </div>
      </section>

      {/* Espacio para evitar que el contenido se superponga al logo */}
      {isSticky && <div className="h-80"></div>}

      {/* Sección de Servicios */}
      <section id="Attendance" className="py-20 bg-white scroll-mt-40">
        <p className="text-3xl font-bold text-black text-center mb-12">
          Nuestros Servicios
        </p>
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map(({ title, text, link, img }, index) => {
            const borderColors = [
              "border-[#00aeef]",
              "border-[#fff200]",
              "border-[#ec008c]",
            ];
            const borderColor = borderColors[index % borderColors.length];

            return (
              <motion.div
                key={index}
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                whileHover={{ scale: 1.05 }}
                className={`relative bg-white p-8 rounded-lg shadow-lg border-l-8 ${borderColor} text-center hover:shadow-2xl transition-all overflow-hidden`}
              >
                <Link to={link} onClick={handleLinkClick} className="block">
                  <h3 className="text-3xl font-semibold text-black mb-4">
                    {title}
                  </h3>
                  <p className="text-gray-700 mb-4 leading-relaxed">{text}</p>

                  {/* Imagen visible solo en mobile */}
                  <img
                    src={img}
                    alt={`Imagen de servicio ${title}`}
                    className="block lg:hidden w-full h-40 object-cover rounded-md mt-4"
                    loading="lazy"
                  />

                  {/* Botones ver más */}
                  <button
                    className="block lg:hidden mt-4 w-full px-6 py-2 rounded-md text-white font-semibold transition-all objecto-cover"
                    style={{ backgroundColor: buttonColors[title] }}
                  >
                    Ver más
                  </button>

                  {/* Imagen animada visible solo en desktop */}
                  <motion.div
                    className="hidden lg:flex opacity-0 absolute inset-0 items-center justify-center bg-black bg-opacity-70 transition-opacity"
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
            );
          })}
        </div>
      </section>

      {/* Sección Informativa */}
      <section id="nosotros" className="bg-white scroll-mt-50">
        <div className="max-w-7xl mx-auto px-6">
          {sections.map(({ id, title, text, img, reverse }, index) => (
            <div
              key={index}
              id={id}
              className={`flex flex-col lg:flex-row ${
                reverse ? "lg:flex-row-reverse" : ""
              } items-center justify-center my-16 shadow-md hover:shadow-2xl transition-shadow duration-300 rounded-lg `}
            >
              <div className="lg:w-1/2 text-center px-6 py-8">
                <h3 className="text-3xl font-semibold text-gray-900 mb-4">
                  {title}
                </h3>

                {Array.isArray(text) ? (
                  <ul className="text-gray-700 mb-4 list-disc list-inside space-y-2 text-left inline-block">
                    {text.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-gray-700 mb-4">{text}</p>
                )}
              </div>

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

      {/* Técnicas */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-black mb-10">Técnicas</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {techniques.map(({ name, icon }, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-center bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-all"
              >
                <div className="flex justify-center items-center">{icon}</div>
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
