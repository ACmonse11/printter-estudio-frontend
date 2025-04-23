import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import portadasocial from "../assets/img/social/pagesocial.png";

import stick from "../assets/img/social/kitssocial.svg";
import cardpre from "../assets/img/social/cajaspersonalizadas.svg";
import playeras from "../assets/img/social/playeras.svg";
import adornos from "../assets/img/social/articulosbodas.svg";
import termos from "../assets/img/social/termos.svg";
import tags from "../assets/img/social/tags.svg";
import agendas from "../assets/img/social/agendas.svg";
import boxes from "../assets/img/social/cajaspersonalizadas.svg";
import welcome from "../assets/img/social/welcomenbags.svg";
import otros from "../assets/img/social/otros.svg";
import stickers from "../assets/img/social/stickers.svg";
import papeleria from "../assets/img/social/papeleriasocial.svg";

import React, { Suspense } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FormContac from "../components/contacus";
import Different from "../components/Different";

interface SectionProps {
  children: React.ReactNode;
  id: string;
}

const fadeInVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
  exit: { opacity: 0, y: -50, transition: { duration: 0.3 } },
};

const Section = ({ children, id }: SectionProps) => {
   const { ref, inView } = useInView({
      triggerOnce: false,
      threshold: 0,
    });

  return (
    <motion.div
      ref={ref}
      id={id}
      className="py-16"
      variants={fadeInVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
    >
      {children}
    </motion.div>
  );
};

const services = [
  {
    title: "Kits",
    desc: "Para eventos xv años, graduaciones,fiestas",
    img: stick,
  },
  {
    title: "Gorras",
    desc: "Personalizadas.",
    img: cardpre,
  },
  {
    title: "Playeras",
    desc: "Algodon, dryfit, polo.",
    img: playeras,
  },
  {
    title: "Artículos de bodas",
    desc: "Tote bags, copas, llaveros, pantuflas, chanclas.",
    img: adornos,
  },
  {
    title: "Termos",
    desc: "Tazas, tequileros, copas, vasos.",
    img: termos,
  },
  {
    title: "Tags",
    desc: "Etiquetas para tus productos.",
    img: tags,
  },
  {
    title: "Stickers",
    desc: "Escolares o sociales.",
    img: stickers,
  },
  {
    title: "Papelería social ",
    desc: "Invitaciones, tarjetas, chip bags, cake toppers, menús, etiquetas de vino",
    img: papeleria,
  },
  {
    title: "Agendas",
    desc: "Para fin de año, personalizada",
    img: agendas,
  },
  {
    title: "Cajas Personalizadas",
    desc: "para bodas o dulceros.",
    img: boxes,
  },
  {
    title: "Welcome bags",
    desc: "Tote bags de cualquier tamaño.",
    img: welcome,
  },
  {
    title: "Otros",
    desc: "Rompecabezas, relojes, sabanas,calcetines, calendarios, botellas de vino",
    img: otros,
  },
  // Puedes seguir agregando más servicios con imágenes
];

const Social = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [showMore, setShowMore] = useState(false);

  const handleClick = () => {
    setShowMore(!showMore);
  };

  return (
    <>
      <Navbar />

      <div
        className="min-h-[60vh] flex items-center justify-center bg-gradient-to-r from-[#CCBAB1] to-[#D9D9D9] relative"
        style={{
          backgroundImage: `url(${portadasocial})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container mx-auto px-6 py-20 flex flex-col items-center text-white relative z-10">
          <div className="text-center">
            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 drop-shadow-lg"
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Artículos Sociales
            </motion.h1>
            <motion.p
              className="text-base sm:text-lg md:text-xl text-center mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 1 }}
            >
              Encuentra el obsequio perfecto para crear momentos inolvidables,
              detalles únicos que dejarán una huella.
            </motion.p>
            <a href="#services">
              <motion.button
                className="bg-transparent text-white px-5 py-2 sm:px-6 sm:py-3 rounded-lg font-bold text-base border-2 border-white hover:bg-white hover:text-gray-900 transition duration-150"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleClick}
              >
                Ver más
              </motion.button>
            </a>
          </div>
        </div>
      </div>

      <Section id="servicios">
        <div className="min-h-[50vh] max-w-7xl mx-auto text-center px-4 sm:px-6">
          <div
            id="services"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 justify-items-center scroll-mt-50"
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                className="relative transition"
                variants={fadeInVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Mobile: imagen arriba flotante + carta debajo */}
                <div className="lg:hidden flex flex-col items-center relative mb-8">
                  {/* Imagen flotando */}
                  <div className="z-10 relative">
                    <img
                      src={service.img}
                      alt={service.title}
                      className="w-64 h-65 object-contain -mb-7 rounded-t-xl"
                    />
                  </div>

                  {/* Carta con texto */}
                  <div className="bg-white rounded-xl shadow-md px-4 pt-8 pb-4 w-64 text-center z-0">
                    <h3 className="text-base font-bold text-[#000] mb-1">
                      {service.title}
                    </h3>
                    <p className="text-sm text-gray-700">{service.desc}</p>
                  </div>
                </div>

                {/* Desktop: carta clásica con hover */}
                <div className="hidden lg:flex w-65 h-60 bg-white rounded-xl shadow-lg hover:shadow-xl transition items-center justify-center overflow-hidden">
                  {hoveredIndex === index ? (
                    <img
                      src={service.img}
                      alt={service.title}
                      className="w-full h-full object-contain transition-all duration-500 transform hover:scale-110"
                    />
                  ) : (
                    <div className="text-center px-2">
                      <h3 className="text-base font-bold text-[#000] mb-1">
                        {service.title}
                      </h3>
                      <p className="text-sm text-gray-700">{service.desc}</p>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>
      <div className="flex justify-center my-1 px-4">
  <a
    href="https://wa.me/5219833110283?text=Me%20gustaría%20ver%20su%20catálogo"
    target="_blank"
    rel="noopener noreferrer"
    className="bg-[#000] text-white py-2 px-4 rounded-lg font-bold text-lg hover:bg-[#CCBAB1] transition duration-300 text-center"
  >
    Consultar catálogo
  </a>
</div>

      <Suspense fallback={<div>Loading Different...</div>}>
        <Different />
      </Suspense>

      <Suspense fallback={<div>Loading FormContac...</div>}>
        <FormContac type="social" />
      </Suspense>

      <Footer />
    </>
  );
};

export default Social;
