import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import portadacor from "../assets/img/corporative/pagecorporative.png";
import kits from "../assets/img/corporative/kits.svg";
import reconocimiento from "../assets/img/corporative/reconocimientos.svg";
import agendas from "../assets/img/corporative/agendas.svg";
import articulos from "../assets/img/corporative/articulospromocionales.svg";
import cajas from "../assets/img/corporative/cajasPersonalizadas.svg";
import signs from "../assets/img/corporative/señales.svg";
import regalos from "../assets/img/corporative/regalospersonalizados.svg";
import papeleria from "../assets/img/corporative/papeleriacorporativos.svg";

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
    desc: "Armamos tus kits para que te enfoques en lo que realmente importa.",
    img: kits,
  },
  {
    title: "Reconocimientos",
    desc: "Herramientas que valoran a las personas y potencian su compromiso y rendimiento.",
    img: reconocimiento,
  },
  {
    title: "Agendas",
    desc: "Desde un regalo de bienvenida hasta para tus eventos mas importantes.",
    img: agendas,
  },
  {
    title: "Artículos Promocionales",
    desc: "Ofrecemos una selección de artículos que fortalezcan la identidad de las marcas.",
    img: articulos,
  },
  {
    title: "Papelería Corporativa",
    desc: "Papelería con diseño corporativo que proyecta profesionalismo y refuerza la imagen de tu empresa.",
    img: papeleria,
  },
  {
    title: "Regalos Corporativos",
    desc: "Personalizamos cada detalle con la identidad de tu empresa.",
    img: regalos,
  },
  {
    title: "Cajas Personalizadas",
    desc: "Diseñamos cajas y empaques que protegen tus envíos y reflejan la esencia de tu marca.",
    img: cajas,
  },
  {
    title: "Señalética",
    desc: "Ofrecemos servicio de impresión de señalización y decoración para empresas y comercios.",
    img: signs,
  },
];

const Corporative = () => {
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
          backgroundImage: `url(${portadacor})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container mx-auto px-6 py-12 flex flex-col items-center text-white relative z-10">
          <div className="text-center">
            <motion.h1
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4 drop-shadow-lg"
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Promocionales Corporativos
            </motion.h1>
            <motion.p
              className="text-sm sm:text-base md:text-lg text-center mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 1 }}
            >
              Descubre cómo un detalle puede mejorar la relación y experiencia
              con tus clientes, proveedores e invitados.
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
    className="bg-[#000] text-white py-2 px-4 rounded-lg font-bold text-lg hover:bg-[#232323] transition duration-300 text-center"
  >
    Consultar catálogo
  </a>
</div>

      <Suspense fallback={<div>Loading Different...</div>}>
        <Different />
      </Suspense>

      <Suspense fallback={<div>Loading FormContac...</div>}>
        <FormContac type="corporative" />
      </Suspense>

      <Footer />
    </>
  );
};

export default Corporative;
