import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import logne from "../assets/img/logo/LOGO NUEVO PRINTTER SIN FONDO.png";
import Footer from "../components/Footer";
import valores from "../assets/img/sections/4.svg";
import videoHero from "../assets/video/Video Project.mp4";

// Fondos de imágenes
import nosotros from "../assets/img/sections/1.webp";
import mision from "../assets/img/sections/2.svg";
import vision from "../assets/img/sections/3.svg";

// Íconos
import Bordado from "../assets/img/icons/Bordado.svg";
import Serigrafia from "../assets/img/icons/Serigrafia.svg";
import Letreros from "../assets/img/icons/Letreros.svg";
import DTFFuv from "../assets/img/icons/DTFuv.svg";
import Impresiones from "../assets/img/icons/Impresion.svg";
import Vinil from "../assets/img/icons/VinilTextil.svg";
import DTFtextil from "../assets/img/icons/DTFtextil.svg";
import Embalaje from "../assets/img/icons/Embalajes.svg";
import sublimacion from "../assets/img/icons/Sublimacion.svg";
import Laser from "../assets/img/icons/Grabado-Láser.svg";
import Corte from "../assets/img/icons/CorteLaser.svg";
import Resina from "../assets/img/icons/Resina-Epóxica.svg";

// Imágenes servicios
import Termos from "../assets/img/sections/termo.webp";
import Tazas from "../assets/img/sections/5.webp";
import Textile from "../assets/img/sections/8.webp";
import Articulos from "../assets/img/sections/17.webp";
import Papeleria from "../assets/img/sections/26.webp";
import Embalajes from "../assets/img/sections/36.webp";
import Kits from "../assets/img/sections/44.webp";

const translations = {
  es: {
    heroSlogan: "Tu marca, tu esencia",
    servicesTitle: "Nuestros Servicios",
    seeMore: "Ver más",
    techniquesTitle: "Técnicas",

    sections: {
      nosotros: {
        title: "¿Quiénes somos?",
        text: "Somos una empresa especializada en artículos promocionales e impresión personalizada, dedicada a ayudar a marcas, emprendedores y empresas a proyectar una imagen profesional y atractiva. Transformamos ideas en productos que comunican, conectan y dejan huella, ofreciendo calidad, creatividad y atención personalizada en cada proyecto.",
      },
      mision: {
        title: "Nuestra Misión",
        text: "Brindar soluciones creativas en artículos promocionales e impresión, ofreciendo productos de alta calidad que fortalezcan la identidad y posicionamiento de nuestros clientes, a través de un servicio confiable, eficiente y cercano.",
      },
      vision: {
        title: "Nuestra Visión",
        text: "Ser una empresa líder en el sector de artículos publicitarios e impresión en nuestra región, reconocida por nuestra innovación, compromiso, calidad y capacidad de convertir cada idea en una poderosa herramienta de marketing.",
      },
      valores: {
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
      },
    },

    services: [
      "TERMOS",
      "TAZAS",
      "TEXTILES",
      "ARTÍCULOS PROMOCIONALES",
      "PAPELERÍA CORPORATIVA & SOCIAL",
      "EMBALAJES & DISPLAYS",
      "KITS",
    ],

    techniques: [
      "Sublimación",
      "Embalajes y displays personalizados",
      "Serigrafía",
      "Bordado",
      "Grabado Láser",
      "Corte Láser",
      "Letreros",
      "Resina Epóxica",
      "DTF UV",
      "Impresiones Digitales de alta calidad",
      "Vinil Textil",
      "DTF Textil",
    ],
  },

  en: {
    heroSlogan: "Your brand, your essence",
    servicesTitle: "Our Services",
    seeMore: "See more",
    techniquesTitle: "Techniques",

    sections: {
      nosotros: {
        title: "Who are we?",
        text: "We are a company specialized in promotional products and custom printing, dedicated to helping brands, entrepreneurs, and businesses project a professional and attractive image. We transform ideas into products that communicate, connect, and leave a lasting impression, offering quality, creativity, and personalized attention in every project.",
      },
      mision: {
        title: "Our Mission",
        text: "To provide creative solutions in promotional products and printing, offering high-quality products that strengthen our clients’ identity and positioning through reliable, efficient, and personalized service.",
      },
      vision: {
        title: "Our Vision",
        text: "To be a leading company in the promotional products and printing industry in our region, recognized for innovation, commitment, quality, and our ability to turn every idea into a powerful marketing tool.",
      },
      valores: {
        title: "Our Values",
        text: [
          "Passion",
          "Commitment",
          "Quality",
          "Responsibility",
          "Customer Service",
          "Creativity",
          "Diversity & Inclusion",
        ],
      },
    },

    services: [
      "TUMBLERS",
      "MUGS",
      "TEXTILES",
      "PROMOTIONAL PRODUCTS",
      "CORPORATE & SOCIAL STATIONERY",
      "PACKAGING & DISPLAYS",
      "KITS",
    ],

    techniques: [
      "Sublimation",
      "Custom Packaging & Displays",
      "Screen Printing",
      "Embroidery",
      "Laser Engraving",
      "Laser Cutting",
      "Signs",
      "Epoxy Resin",
      "DTF UV",
      "High-Quality Digital Printing",
      "Heat Transfer Vinyl",
      "Textile DTF",
    ],
  },
};

const techniques = [
  {
    nameKey: 0,
    icon: <img src={sublimacion} alt="Sublimación" className="w-29 h-16 object-contain" />,
  },
  {
    nameKey: 1,
    icon: <img src={Embalaje} alt="Embalajes" className="w-30 h-16 object-contain" />,
  },
  {
    nameKey: 2,
    icon: <img src={Serigrafia} alt="Serigrafía" className="w-24 h-16 object-contain" />,
  },
  {
    nameKey: 3,
    icon: <img src={Bordado} alt="Bordado" className="w-24 h-16 object-contain" />,
  },
  {
    nameKey: 4,
    icon: <img src={Laser} alt="Grabado Láser" className="w-20 h-20 object-contain" />,
  },
  {
    nameKey: 5,
    icon: <img src={Corte} alt="Corte Láser" className="w-30 h-20 object-contain" />,
  },
  {
    nameKey: 6,
    icon: <img src={Letreros} alt="Letreros" className="w-30 h-20 object-contain" />,
  },
  {
    nameKey: 7,
    icon: <img src={Resina} alt="Resina Epóxica" className="w-30 h-20 object-contain" />,
  },
  {
    nameKey: 8,
    icon: <img src={DTFFuv} alt="DTF UV" className="w-30 h-20 object-contain" />,
  },
  {
    nameKey: 9,
    icon: <img src={Impresiones} alt="Impresiones" className="w-30 h-20 object-contain" />,
  },
  {
    nameKey: 10,
    icon: <img src={Vinil} alt="Vinil Textil" className="w-30 h-20 object-contain" />,
  },
  {
    nameKey: 11,
    icon: <img src={DTFtextil} alt="DTF Textil" className="w-30 h-20 object-contain" />,
  },
];

const services = [
  { titleKey: 0, link: "/Termos", img: Termos },
  { titleKey: 1, link: "/Tazas", img: Tazas },
  { titleKey: 2, link: "/Textil", img: Textile },
  { titleKey: 3, link: "/Articulos", img: Articulos },
  { titleKey: 4, link: "/Papeleria", img: Papeleria },
  { titleKey: 5, link: "/Embalajes", img: Embalajes },
  { titleKey: 6, link: "/Kits", img: Kits },
];

const sections = [
  { id: "nosotros", img: nosotros, reverse: false },
  { id: "mision", img: mision, reverse: true },
  { id: "vision", img: vision, reverse: false },
  { id: "valores", img: valores, reverse: true },
];

const ServicesSection = () => {
  const handleLinkClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const [isSticky, setIsSticky] = useState(false);

  const savedLang = localStorage.getItem("lang");
  const browserLang = navigator.language.toLowerCase();

  const lang =
    savedLang === "es" || savedLang === "en"
      ? savedLang
      : browserLang.startsWith("en")
      ? "en"
      : "es";

  const t = translations[lang];

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  console.log("savedLang:", savedLang);
  console.log("browserLang:", browserLang);
  console.log("lang aplicado:", lang);

  return (
    <>
      <div className="w-full h-2 bg-gradient-to-r from-[#00aeef] via-[#ec008c] via-50% to-[#fff200]" />

      <section
        className={`relative overflow-hidden transition-all duration-500 ease-in-out ${
          isSticky
            ? "fixed top-0 left-0 w-full bg-black shadow-md z-50"
            : "bg-black pt-20 pb-12 text-center"
        }`}
      >
        {!isSticky && (
          <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover">
            <source src={videoHero} type="video/mp4" />
          </video>
        )}

        {!isSticky && <div className="absolute inset-0 bg-black/60"></div>}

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
            {t.heroSlogan}
          </h2>
        </div>
      </section>

      <section id="Attendance" className="py-20 bg-white scroll-mt-40">
        <p className="text-3xl font-bold text-black text-center mb-12">
          {t.servicesTitle}
        </p>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 items-stretch">
          {services.map(({ titleKey, link, img }, index) => {
            const title = t.services[titleKey];

            const borderColors = [
              "border-[#a6ceef]",
              "border-[#a6a6a6]",
              "border-[#ffbd59]",
              "border-[#ffde59]",
              "border-[#ffecf5]",
              "border-[#b4dbcd]",
              "border-[#e6ccad]",
            ];

            const borderColor = borderColors[index % borderColors.length];

            return (
              <motion.div
                key={index}
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                whileHover={{ scale: 1.02 }}
                className={`w-full relative bg-white p-6 rounded-lg shadow-lg border-l-8 ${borderColor} text-center hover:shadow-2xl transition-all overflow-hidden min-h-[200px] flex flex-col justify-center`}
              >
                <Link to={link} onClick={handleLinkClick} className="block">
                  <h3 className="text-2xl font-semibold text-black mb-3">{title}</h3>

                  <img
                    src={img}
                    alt={`Imagen de servicio ${title}`}
                    className="block lg:hidden w-full h-32 object-cover rounded-md mt-3"
                    loading="lazy"
                  />

                  <button className="block lg:hidden mt-3 w-full px-5 py-2 rounded-md text-white font-semibold transition-all bg-black">
                    {t.seeMore}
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
            );
          })}
        </div>
      </section>

      <section id="nosotros" className="bg-white scroll-mt-50">
        <div className="max-w-7xl mx-auto px-6">
          {sections.map(({ id, img, reverse }, index) => {
            const sectionContent = t.sections[id as keyof typeof t.sections];

            return (
              <div
                key={index}
                id={id}
                className={`flex flex-col lg:flex-row ${
                  reverse ? "lg:flex-row-reverse" : ""
                } items-center justify-center my-16 shadow-md hover:shadow-2xl transition-shadow duration-300 rounded-lg`}
              >
                <div className="lg:w-1/2 text-center px-6 py-8">
                  <h3 className="text-3xl font-semibold text-gray-900 mb-4">
                    {sectionContent.title}
                  </h3>

                  {Array.isArray(sectionContent.text) ? (
                    <ul className="text-gray-700 mb-4 list-disc list-inside space-y-2 text-left inline-block">
                      {sectionContent.text.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-gray-700 mb-4">{sectionContent.text}</p>
                  )}
                </div>

                <div className="lg:w-1/2 overflow-hidden rounded-lg shadow-lg">
                  <motion.img
                    src={img}
                    alt={sectionContent.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    initial={{ scale: 1 }}
                    animate={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-black mb-10">{t.techniquesTitle}</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {techniques.map(({ nameKey, icon }, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-center bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-all"
              >
                <div className="flex justify-center items-center">{icon}</div>
                <h3 className="text-xl font-semibold text-gray-800 mt-4">
                  {t.techniques[nameKey]}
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