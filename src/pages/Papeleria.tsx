import React, { Suspense } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

import stick from "../assets/img/social/Kit-Social.webp";
import cardpre from "../assets/img/social/Gorras.webp";
import playeras from "../assets/img/social/Playeras.webp";
import adornos from "../assets/img/social/Articulos-Bodas.webp";
import termos from "../assets/img/social/Termos.webp";
import tags from "../assets/img/social/Tags.webp";
import agendas from "../assets/img/social/Agendas.webp";
import boxes from "../assets/img/social/Cajas-Perso.webp";
import welcome from "../assets/img/social/Welcome-Bag.webp";
import otros from "../assets/img/social/Otros.webp";
import stickers from "../assets/img/social/stickers.webp";
import papeleria from "../assets/img/social/Papeleria-Social.webp";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FormContac from "../components/contacus";
import Different from "../components/Different";

interface SectionProps {
  children: React.ReactNode;
  id: string;
}

const fadeInVariants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

const Section = ({ children, id }: SectionProps) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.section
      ref={ref}
      id={id}
      variants={fadeInVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
    >
      {children}
    </motion.section>
  );
};

const services = [
  {
    title: "Kits",
    desc: "Para XV años, graduaciones y fiestas.",
    img: stick,
  },
  {
    title: "Gorras",
    desc: "Personalizadas para cualquier evento.",
    img: cardpre,
  },
  {
    title: "Playeras",
    desc: "Algodón, dryfit y tipo polo.",
    img: playeras,
  },
  {
    title: "Artículos de bodas",
    desc: "Copas, tote bags, llaveros y más.",
    img: adornos,
  },
  {
    title: "Termos",
    desc: "Tazas, vasos, copas y tequileros.",
    img: termos,
  },
  {
    title: "Tags",
    desc: "Etiquetas personalizadas para productos.",
    img: tags,
  },
  {
    title: "Stickers",
    desc: "Diseños escolares o sociales.",
    img: stickers,
  },
  {
    title: "Papelería social",
    desc: "Invitaciones, menús y cake toppers.",
    img: papeleria,
  },
  {
    title: "Agendas",
    desc: "Diseños personalizados para fin de año.",
    img: agendas,
  },
  {
    title: "Cajas Personalizadas",
    desc: "Perfectas para bodas y dulceros.",
    img: boxes,
  },
  {
    title: "Welcome bags",
    desc: "Tote bags de cualquier tamaño.",
    img: welcome,
  },
  {
    title: "Otros",
    desc: "Rompecabezas, relojes y botellas.",
    img: otros,
  },
];

const Papeleria = () => {
  return (
    <div className="overflow-x-hidden bg-[#fff8fc]">

      <Navbar />

      {/* HERO */}
      <section
        className="
        relative
        overflow-hidden
        bg-[#ffecf5]
        pt-28
        sm:pt-32
        pb-16
        sm:pb-24
      "
      >

        {/* EFFECTS */}
        <div className="
          absolute
          top-[-120px]
          right-[-120px]
          w-[320px]
          sm:w-[450px]
          h-[320px]
          sm:h-[450px]
          bg-[#ffd6ea]
          opacity-40
          rounded-full
          blur-3xl
        "></div>

        <div className="
          absolute
          bottom-[-150px]
          left-[-150px]
          w-[350px]
          sm:w-[500px]
          h-[350px]
          sm:h-[500px]
          bg-[#fff7fb]
          opacity-30
          rounded-full
          blur-3xl
        "></div>

        {/* PATTERN */}
        <div className="
          absolute
          inset-0
          opacity-[0.04]
          bg-[radial-gradient(#5a3b4c_1px,transparent_1px)]
          [background-size:22px_22px]
        "></div>

        <div className="
          max-w-7xl
          mx-auto
          px-4
          sm:px-6
          lg:px-8
          relative
          z-10
        ">

          <div className="
            grid
            grid-cols-1
            lg:grid-cols-2
            gap-12
            lg:gap-16
            items-start
          ">

            {/* LEFT */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left"
            >

              {/* BADGE */}
              <div className="
                inline-flex
                items-center
                bg-white/70
                backdrop-blur-md
                px-5
                py-2
                rounded-full
                text-[#7a3f63]
                text-sm
                sm:text-base
                font-semibold
                shadow-lg
                mb-8
                border
                border-white/40
              ">
                Artículos Sociales Premium
              </div>

              {/* TITLE */}
              <h1 className="
                text-4xl
                sm:text-5xl
                lg:text-7xl
                font-black
                text-[#7a3f63]
                leading-[1.05]
              ">
                Detalles
                <span className="block text-[#b65f91]">
                  Memorables
                </span>
              </h1>

              {/* DESCRIPTION */}
              <p className="
                mt-6
                text-base
                sm:text-lg
                lg:text-xl
                text-[#86546e]
                leading-relaxed
                max-w-2xl
                mx-auto
                lg:mx-0
              ">
                Creamos artículos personalizados y detalles únicos
                para eventos especiales, celebraciones y momentos
                inolvidables.
              </p>

              {/* BUTTONS */}
              <div className="
                mt-10
                flex
                flex-col
                sm:flex-row
                gap-4
                justify-center
                lg:justify-start
              ">

                <a
                  href="#services"
                  className="
                    w-full
                    sm:w-auto
                    bg-[#7a3f63]
                    hover:bg-[#96557a]
                    text-white
                    px-8
                    py-4
                    rounded-2xl
                    font-bold
                    text-base
                    sm:text-lg
                    shadow-[0_15px_35px_rgba(0,0,0,0.18)]
                    transition-all
                    duration-300
                    hover:scale-[1.03]
                    text-center
                  "
                >
                  Ver Servicios
                </a>

                <a
                  href="https://wa.me/5219833110283"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    w-full
                    sm:w-auto
                    bg-white/70
                    backdrop-blur-md
                    hover:bg-white
                    text-[#7a3f63]
                    px-8
                    py-4
                    rounded-2xl
                    font-semibold
                    text-base
                    sm:text-lg
                    shadow-lg
                    border
                    border-white/40
                    transition-all
                    duration-300
                    hover:scale-[1.03]
                    text-center
                  "
                >
                  Contactar
                </a>
              </div>
            </motion.div>

            {/* RIGHT */}
            <motion.div
              className="relative hidden lg:block"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >

              <div className="
                bg-white/20
                backdrop-blur-xl
                border
                border-white/30
                rounded-[40px]
                p-8
                shadow-[0_25px_80px_rgba(0,0,0,0.15)]
              ">

                <div className="grid grid-cols-2 gap-5">

                  {services.slice(0, 4).map((service, index) => (
                    <div
                      key={index}
                      className="
                        bg-white
                        rounded-3xl
                        p-5
                        shadow-xl
                        hover:shadow-2xl
                        transition-all
                        duration-300
                        hover:-translate-y-2
                      "
                    >
                      <img
                        src={service.img}
                        alt={service.title}
                        className="
                          w-full
                          h-40
                          object-cover
                          rounded-2xl
                          mb-4
                        "
                      />

                      <h3 className="
                        text-[#7a3f63]
                        font-bold
                        text-lg
                      ">
                        {service.title}
                      </h3>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* WAVE */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
          <svg
            className="relative block w-full h-[80px] sm:h-[120px]"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1440 320"
          >
            <path
              fill="#fff8fc"
              fillOpacity="1"
              d="M0,224L60,208C120,192,240,160,360,165.3C480,171,600,213,720,224C840,235,960,213,1080,192C1200,171,1320,149,1380,138.7L1440,128L1440,320L0,320Z"
            ></path>
          </svg>
        </div>
      </section>

      {/* SERVICES */}
      <Section id="services">

        <section className="
          bg-[#fff8fc]
          py-16
          sm:py-24
          relative
          overflow-hidden
        ">

          {/* DECORATIONS */}
          <div className="absolute top-10 left-10 w-40 h-40 border border-[#ffcbe3] rounded-full opacity-20"></div>

          <div className="absolute bottom-10 right-10 w-56 h-56 border border-[#ffcbe3] rounded-full opacity-20"></div>

          <div className="
            max-w-7xl
            mx-auto
            px-4
            sm:px-6
            lg:px-8
            relative
            z-10
          ">

            {/* TITLE */}
            <div className="text-center mb-16 sm:mb-20">

              <span className="
                bg-[#e27aac]
                text-white
                px-6
                py-2
                rounded-full
                text-sm
                font-semibold
                shadow-lg
              ">
                EVENTOS Y CELEBRACIONES
              </span>

              <h2 className="
                mt-8
                text-4xl
                sm:text-5xl
                lg:text-7xl
                font-black
                text-[#7a3f63]
              ">
                Nuestros Servicios
              </h2>

              <div className="
                w-28
                h-1
                bg-[#e27aac]
                mx-auto
                rounded-full
                mt-5
              "></div>

              <p className="
                mt-8
                max-w-3xl
                mx-auto
                text-base
                sm:text-lg
                lg:text-xl
                text-[#866071]
                leading-relaxed
              ">
                Diseños personalizados y artículos sociales
                pensados para crear experiencias únicas y especiales.
              </p>
            </div>

            {/* GRID */}
            <div className="
              grid
              grid-cols-1
              sm:grid-cols-2
              lg:grid-cols-4
              gap-6
              sm:gap-8
            ">

              {services.map((service, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="
                    group
                    bg-white
                    rounded-[30px]
                    overflow-hidden
                    shadow-xl
                    hover:shadow-2xl
                    transition-all
                    duration-500
                  "
                >

                  {/* IMAGE */}
                  <div className="
                    relative
                    overflow-hidden
                    h-56
                    sm:h-64
                  ">

                    <div className="
                      absolute
                      inset-0
                      bg-[#fff1f7]
                    "></div>

                    <img
                      src={service.img}
                      alt={service.title}
                      className="
                        relative
                        z-10
                        w-full
                        h-full
                        object-contain
                        p-6
                        group-hover:scale-110
                        transition-transform
                        duration-700
                      "
                    />
                  </div>

                  {/* CONTENT */}
                  <div className="px-6 pb-8 text-center">

                    <h3 className="
                      text-xl
                      sm:text-2xl
                      font-black
                      text-[#7a3f63]
                      mb-4
                    ">
                      {service.title}
                    </h3>

                    <div className="
                      w-14
                      h-1
                      bg-[#e27aac]
                      mx-auto
                      rounded-full
                      mb-4
                    "></div>

                    <p className="
                      text-sm
                      sm:text-base
                      text-[#80616f]
                      leading-relaxed
                    ">
                      {service.desc}
                    </p>

                    <button className="
                      mt-6
                      w-12
                      h-12
                      rounded-full
                      bg-[#e27aac]
                      text-white
                      text-xl
                      shadow-lg
                      hover:scale-110
                      transition-all
                      duration-300
                    ">
                      →
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </Section>

      {/* CTA */}
      <section className="
        bg-[#fff8fc]
        py-16
        sm:py-24
        px-4
        sm:px-6
      ">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="
            max-w-6xl
            mx-auto
            bg-[#7a3f63]
            rounded-[35px]
            sm:rounded-[45px]
            overflow-hidden
            relative
            shadow-[0_25px_80px_rgba(0,0,0,0.25)]
          "
        >

          {/* EFFECTS */}
          <div className="
            absolute
            top-[-50px]
            right-[-50px]
            w-64
            h-64
            bg-[#ffbfdc]
            opacity-20
            rounded-full
            blur-3xl
          "></div>

          {/* CONTENT */}
          <div className="
            relative
            z-10
            px-6
            sm:px-12
            lg:px-20
            py-14
            sm:py-20
            text-center
          ">

            <h2 className="
              text-3xl
              sm:text-5xl
              lg:text-6xl
              font-black
              text-white
              leading-tight
            ">
              Haz tus eventos
              <span className="block text-[#ffd0e6]">
                inolvidables
              </span>
            </h2>

            <p className="
              mt-6
              max-w-3xl
              mx-auto
              text-base
              sm:text-lg
              lg:text-xl
              text-[#ffe7f2]
              leading-relaxed
            ">
              Creamos artículos personalizados y detalles únicos
              para bodas, graduaciones, fiestas y eventos especiales.
            </p>

            {/* BUTTONS */}
            <div className="
              mt-10
              flex
              flex-col
              sm:flex-row
              justify-center
              gap-4
            ">

              <a
                href="https://printterestudio.com/bio/"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  w-full
                  sm:w-auto
                  bg-[#ffd5e9]
                  hover:bg-[#ffe4f1]
                  text-[#7a3f63]
                  px-10
                  py-4
                  rounded-2xl
                  font-black
                  text-base
                  sm:text-lg
                  shadow-xl
                  transition-all
                  duration-300
                  hover:scale-105
                "
              >
                Consultar Catálogo
              </a>

              <a
                href="#services"
                className="
                  w-full
                  sm:w-auto
                  border
                  border-white/30
                  hover:bg-white/10
                  text-white
                  px-10
                  py-4
                  rounded-2xl
                  font-semibold
                  text-base
                  sm:text-lg
                  transition-all
                  duration-300
                "
              >
                Ver Servicios
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* COMPONENTS */}
      <Suspense fallback={<div>Cargando...</div>}>
        <Different />
      </Suspense>

      <Suspense fallback={<div>Cargando formulario...</div>}>
        <FormContac type="social" />
      </Suspense>

      <Footer />
    </div>
  );
};

export default Papeleria;