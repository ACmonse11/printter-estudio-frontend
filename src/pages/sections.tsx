import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import logne from "../assets/img/logo/LOGO NUEVO PRINTTER SIN FONDO.png";
import Footer from "../components/Footer";
import valores from "../assets/img/sections/4.svg";
import videoHero from "../assets/video/Video Project.mp4";

// Fondos de imágenes
import nosotros from "../assets/img/sections/1.svg";
import mision from "../assets/img/sections/2.svg";
import vision from "../assets/img/sections/3.svg";
import Bordado from "../assets/img/icons/Bordado.svg";
import Serigrafia from "../assets/img/icons/Serigrafia.svg";
import Letreros from "../assets/img/icons/Letreros.svg";
import DTFFuv from "../assets/img/icons/DTFuv.svg";
import Impresiones from "../assets/img/icons/Impresion.svg";
import Vinil from "../assets/img/icons/VinilTextil.svg";
import DTFtextil from "../assets/img/icons/DTFtextil.svg";
import Embalajes from "../assets/img/icons/Embalajes.svg";
// Nuevas imagenes
import Articulos from "../assets/img/sections/articulospromocionales.webp"
import displays from "../assets/img/sections/displays&embalajes.webp"
import kitssociales from "../assets/img/sections/kitssociales&corporativos.webp"
import papeleriasocial from "../assets/img/sections/papeleriasocial&corporativa.webp"
import tazas from "../assets/img/sections/tazas.webp"
import termos from "../assets/img/sections/termos.webp"
import textiles from "../assets/img/sections/textiles.webp"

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
    title: "Artículos Promocionales",

    link: "/articulos",
    img: Articulos,
  },
    {
    title: "Displays y Embalajes",

    link: "/displays",
    img: displays,
  },
    {
    title: "Kits Sociales & corporativos",
    link: "/kits",
    img: kitssociales,
  },
    {
    title: "Papelería Social & Corporativa",

    link: "/Corporativo",
    img: papeleriasocial,
  },
  {
    title: "Tazas",

    link: "/tazas",
    img: tazas,
  },
  {
    title: "Termos",
    link: "/termos",
    img: termos,
  },
    {
    title: "Textiles",
    link: "/Textil",
    img: textiles,
    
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
  className={`relative overflow-hidden transition-all duration-500 ease-in-out ${
    isSticky
      ? "fixed top-0 left-0 w-full bg-black shadow-md z-50"
      : "bg-black pt-20 pb-12 text-center"
  }`}
>
  {/* VIDEO DE FONDO */}
  {!isSticky && (
    <video
      autoPlay
      loop
      muted
      playsInline
      className="absolute inset-0 w-full h-full object-cover"
    >
      <source src={videoHero} type="video/mp4" />
    </video>
  )}

  {/* OVERLAY OSCURO (para que el texto se vea bien) */}
  {!isSticky && (
    <div className="absolute inset-0 bg-black/60"></div>
  )}

  {/* CONTENIDO */}
  <div
    className={`relative max-w-6xl mx-auto px-6 flex transition-all duration-500 ease-in-out ${
      isSticky
        ? "flex-row items-center justify-between py-0"
        : "flex-col items-center"
    }`}
  >
    <a href="#Attendance" className="scroll-mt-50">
      <img
        src={logne}
        alt="Printter Studios logo"
        className={`transition-all duration-500 ease-in-out ${
          isSticky
            ? "w-32 md:w-40 lg:w-48 ml-0"
            : "w-56 md:w-64 lg:w-[25rem] mb-6"
        }`}
      />
    </a>

    <h2
      className={`text-2xl font-bold text-white transition-all duration-500 ease-in-out ${
        isSticky ? "text-right ml-auto" : "text-center"
      }`}
    >
      "Tu marca, tu esencia"
    </h2>
  </div>
</section>


      {/* Sección de Servicios */}
      <section id="Attendance" className="py-20 bg-white scroll-mt-40">
        <p className="text-3xl font-bold text-black text-center mb-12">
          Nuestros Servicios
        </p>
       <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 items-stretch ">
  {services.map(({ title, link, img }, index) => {
    const borderColors = [
      "border-[#fff200]",
      "border-[#54BAAD]",
      "border-[#ec008c]",
      "border-[#000000]",
      "border-[#57A161]",
      "border-[#8C469C]",
      "border-[#00aeef]",
    ];

    const borderColor = borderColors[index % borderColors.length];

    return (
      <div
      >
<motion.div
  initial={{ y: 100, opacity: 0 }}
  animate={{ y: 0, opacity: 1 }}
  transition={{ duration: 0.5, ease: "easeOut" }}
  whileHover={{ scale: 1.02 }}
  className={`w-full relative bg-white p-6 rounded-lg shadow-lg border-l-8 ${borderColor} text-center hover:shadow-2xl transition-all overflow-hidden min-h-[200px] flex flex-col justify-center`}
>
  <Link to={link} onClick={handleLinkClick} className="block">
    <h3 className="text-2xl font-semibold text-black mb-3">
      {title}
    </h3>

    <img
      src={img}
      alt={`Imagen de servicio ${title}`}
      className="block lg:hidden w-full h-32 object-cover rounded-md mt-3"
      loading="lazy"
    />

    <button
      className="block lg:hidden mt-3 w-full px-5 py-2 rounded-md text-white font-semibold transition-all"
      style={{ backgroundColor: buttonColors[title] }}
    >
      Ver más
    </button>

    <motion.div
      className="hidden lg:flex opacity-0 absolute inset-0 items-center justify-center bg-black bg-opacity-70"
      whileHover={{ opacity: 1 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      <motion.img
        src={img}
        alt={`Imagen de servicio ${title}`}
        className="w-full h-full object-cover rounded-lg"
        whileHover={{ scale: 1.1 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        loading="lazy"
      />
    </motion.div>
  </Link>
</motion.div>
      </div>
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
                className="flex flex-col items-center justify-center bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-all "
              >
                <div className="flex justify-center items-center ">{icon}</div>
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
