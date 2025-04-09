import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import portadasocial from "../assets/img/social/pagesocial.png";

import stick from "../assets/img/social/31.svg";
import cardpre from "../assets/img/social/37.svg";
import playeras from "../assets/img/social/33.svg";
import adornos from "../assets/img/social/38.svg";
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
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.2 });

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

interface CardProps {
  title: string;
  imgSrc: string;
  link: string;
}

const Card = React.memo(({ title, imgSrc, link }: CardProps) => (
  <motion.div
    className="flex flex-col rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300"
    whileHover={{ scale: 1.03 }}
    variants={fadeInVariants}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: false }}
  >
    <img
      src={imgSrc}
      alt={title}
      className="w-full h-64 object-cover"
      loading="lazy"
    />
    <div className="p-4 bg-white">
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="block w-full bg-[#575656] text-white py-3 px-6 rounded-xl font-bold text-lg hover:bg-[#3c3332] transition duration-300 text-center"
      >
        {title}
      </a>
    </div>
  </motion.div>
));

const Social = () => {
  const [showMore, setShowMore] = useState(false);

  const handleClick = () => {
    setShowMore(!showMore);
  };

  return (
    <>
      <Navbar />

      <div
        className="min-h-screen flex items-center justify-center bg-gradient-to-r from-[#CCBAB1] to-[#D9D9D9] relative"
        style={{
          backgroundImage: `url(${portadasocial})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black opacity-70"></div>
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
                className="bg-transparent text-white px-6 py-3 sm:px-8 sm:py-4 rounded-lg font-bold text-lg border-2 border-white hover:bg-white hover:text-gray-900 transition duration-150"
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

      <Suspense fallback={<div>Loading Products...</div>}>
        <Section id="productos">
          <div className="max-w-7xl mx-auto text-center px-4 sm:px-6">
            <h2
              id="services"
              className="text-3xl sm:text-4xl font-extrabold mb-6 text-[#000] scroll-mt-50"
            >
              Galería de Productos
            </h2>
            <p className="text-lg sm:text-xl text-gray-700 mb-12">
              Echa un vistazo a algunos de nuestros productos personalizados más
              populares. Cada uno ha sido diseñado para hacer tu regalo aún más
              especial.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {[stick, cardpre, playeras, adornos].map((img, index) => (
                <Card
                  key={index}
                  title="Ver galería"
                  imgSrc={img}
                  link="https://wa.me/5219833110283?text=Me%20gustaría%20ver%20su%20catálogo"
                />
              ))}
            </div>
          </div>
        </Section>
      </Suspense>

      <Suspense fallback={<div>Loading Different...</div>}>
        <Different />
      </Suspense>

      <Section id="servicios">
        <div className="min-h-[50vh] max-w-7xl mx-auto text-center px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-6 text-[#000]">
            Servicios Sociales
          </h2>
          <p className="text-lg sm:text-xl text-gray-700 mb-12">
            Ofrecemos una variedad de soluciones para satisfacer las necesidades
            de tu empresa, siempre con el objetivo de ayudarte a destacar y
            lograr tus objetivos.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              "Kits",
              "Gorras",
              "Playeras",
              "Artículos de bodas",
              "Termos",
              "Tags",
              "Stickers",
              "Papelería social",
              "Agendas",
              "Cajas personalizadas",
              "Welcome bags",
              "Otros",
            ].map((title, index) => (
              <motion.div
                key={index}
                className="bg-white p-6 sm:p-8 rounded-xl shadow-lg hover:shadow-xl transition"
                variants={fadeInVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false }}
              >
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#000] mb-4">
                  {title}
                </h3>
                <p className="text-gray-700">
                  Descripción del servicio relacionado con {title.toLowerCase()}
                  .
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      <Suspense fallback={<div>Loading FormContac...</div>}>
        <FormContac type="social" />
      </Suspense>

      <Footer />
    </>
  );
};

export default Social;
