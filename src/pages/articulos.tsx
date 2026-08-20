import React, { Suspense } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

//NUEVOS
import accesorios_oficina from "../assets/img/articulos/accesorios_oficina.webp";
import agendas from "../assets/img/articulos/agendas.webp";
import boligrafos from "../assets/img/articulos/boligrafos_lapices.webp";
import libretas from "../assets/img/articulos/libretas.webp";
import memos from "../assets/img/articulos/memos_adhesivos.webp";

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
    title: "AGENDAS",
    // desc: "Armamos kits personalizados para empresas y eventos.",
    img: agendas,
  },
  {
    title: "LIBRETAS",
    // desc: "Armamos kits personalizados para empresas y eventos.",
    img: libretas,
  },
  {
    title: "BOLÍGRAFOS Y LÁPICES",
    // desc: "Armamos kits personalizados para empresas y eventos.",
    img: boligrafos,
  },
  {
    title: "MEMOS Y ADHESIVOS",
    // desc: "Armamos kits personalizados para empresas y eventos.",
    img: memos,
  },
  {
    title: "Agendas",
    desc: "Diseños corporativos elegantes y funcionales.",
    img: agendas,
  },
  {
    title: "ACCESORIOS OFICINA",
    desc: "Productos que generan impacto visual.",
    img: accesorios_oficina,
  },

];

const Articulos = () => {
  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#ffde59] min-h-screen flex items-center">

        {/* EFFECTS */}
        <div className="absolute top-[-120px] right-[-120px] w-[450px] h-[450px] bg-[#fff1a8] opacity-40 rounded-full blur-3xl"></div>

        <div className="absolute bottom-[-150px] left-[-150px] w-[500px] h-[500px] bg-[#fff9d7] opacity-30 rounded-full blur-3xl"></div>

        {/* GRID */}
        <div className="absolute inset-0 opacity-[0.05] bg-[radial-gradient(#1f1f1f_1px,transparent_1px)] [background-size:22px_22px]"></div>

        <div className="max-w-7xl mx-auto px-6 py-24 relative z-10">

          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* LEFT */}
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >

              <div className="inline-flex items-center bg-white/70 backdrop-blur-md px-5 py-2 rounded-full text-[#5e4300] font-semibold shadow-lg mb-8">
                Soluciones Creativas Premium
              </div>

              <h1 className="text-5xl md:text-7xl font-black text-[#5e4300] leading-tight">
                Artículos
                <span className="block text-[#8a6200]">
                  Promocionales
                </span>
              </h1>

              <p className="mt-8 text-lg md:text-xl text-[#70581f] leading-relaxed max-w-2xl">
                Diseñamos productos promocionales personalizados
                que ayudan a fortalecer la identidad visual y
                profesional de tu empresa.
              </p>

              <div className="mt-12 flex flex-col sm:flex-row gap-5">

                <a
                  href="#services"
                  className="bg-[#5e4300] hover:bg-[#7a5900] text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl transition-all duration-300 hover:scale-105"
                >
                  Ver Servicios
                </a>

                <a
                  href="https://wa.me/5219833110283"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/70 backdrop-blur-md hover:bg-white text-[#5e4300] px-8 py-4 rounded-2xl font-semibold text-lg shadow-lg transition-all duration-300 hover:scale-105"
                >
                  Contactar
                </a>
              </div>
            </motion.div>

            {/* RIGHT */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >

              <div className="bg-white/20 backdrop-blur-xl border border-white/30 rounded-[40px] p-8 shadow-2xl">

                <div className="grid grid-cols-2 gap-5">

                  {services.slice(0, 4).map((service, index) => (
                    <div
                      key={index}
                      className="bg-white rounded-3xl p-5 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                    >
                      <img
                        src={service.img}
                        alt={service.title}
                        className="w-full h-36 object-cover rounded-2xl mb-4"
                      />

                      <h3 className="text-[#5e4300] font-bold text-lg">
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
            className="relative block w-full h-[120px]"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1440 320"
          >
            <path
              fill="#fff8d9"
              fillOpacity="1"
              d="M0,224L60,208C120,192,240,160,360,165.3C480,171,600,213,720,224C840,235,960,213,1080,192C1200,171,1320,149,1380,138.7L1440,128L1440,320L0,320Z"
            ></path>
          </svg>
        </div>
      </section>

      {/* SERVICES */}
      <Section id="services">

        <div className="bg-[#fff8d9] py-24 relative overflow-hidden">

          {/* DECORATIONS */}
          <div className="absolute top-10 left-10 w-40 h-40 border border-[#ffde59] rounded-full opacity-20"></div>

          <div className="absolute bottom-10 right-10 w-56 h-56 border border-[#ffde59] rounded-full opacity-20"></div>

          <div className="max-w-7xl mx-auto px-6 relative z-10">

            {/* TITLE */}
            <div className="text-center mb-20">

              <span className="bg-[#f4b400] text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
                SOLUCIONES PROMOCIONALES
              </span>

              <h2 className="mt-8 text-5xl md:text-7xl font-black text-[#5e4300]">
                Nuestros Servicios
              </h2>

              <div className="w-28 h-1 bg-[#f4b400] mx-auto rounded-full mt-5"></div>

              <p className="mt-8 max-w-3xl mx-auto text-[#7b6529] text-xl leading-relaxed">
                Productos promocionales diseñados para transmitir
                creatividad, profesionalismo y presencia de marca.
              </p>
            </div>

            {/* GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

              {services.map((service, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="group bg-white rounded-[30px] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500"
                >

                  {/* IMAGE */}
                  <div className="relative overflow-hidden h-64">

                    <div className="absolute inset-0 bg-[#fff4c5]"></div>

                    <img
                      src={service.img}
                      alt={service.title}
                      className="relative z-10 w-full h-full object-contain p-6 group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>

                  {/* CONTENT */}
                  <div className="px-6 pb-8 text-center">

                    <h3 className="text-2xl font-black text-[#5e4300] mb-4">
                      {service.title}
                    </h3>

                    <div className="w-14 h-1 bg-[#f4b400] mx-auto rounded-full mb-4"></div>

                    <p className="text-[#75633a] leading-relaxed">
                      {service.desc}
                    </p>

                    <button className="mt-6 w-12 h-12 rounded-full bg-[#f4b400] text-white text-xl shadow-lg hover:scale-110 transition-all duration-300">
                      →
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <section className="bg-[#fff8d9] py-24 px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-6xl mx-auto bg-[#5e4300] rounded-[45px] overflow-hidden relative shadow-[0_25px_80px_rgba(0,0,0,0.25)]"
        >

          {/* EFFECTS */}
          <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-[#ffde59] opacity-20 rounded-full blur-3xl"></div>

          <div className="absolute bottom-[-70px] left-[-70px] w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>

          <div className="relative z-10 px-8 md:px-20 py-20 text-center">

            <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">
              Impulsa tu
              <span className="block text-[#ffde59]">
                identidad visual
              </span>
            </h2>

            <p className="mt-8 max-w-3xl mx-auto text-[#ffeeb1] text-lg md:text-xl leading-relaxed">
              Creamos soluciones promocionales modernas,
              llamativas y profesionales para empresas
              que buscan destacar visualmente.
            </p>

            <div className="mt-12 flex flex-col sm:flex-row justify-center gap-5">

              <a
                href="https://printterestudio.com/bio/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#ffde59] hover:bg-[#ffe98a] text-[#5e4300] px-10 py-4 rounded-2xl font-black text-lg shadow-xl transition-all duration-300 hover:scale-105"
              >
                Consultar Catálogo
              </a>

              <a
                href="#services"
                className="border border-white/30 hover:bg-white/10 text-white px-10 py-4 rounded-2xl font-semibold text-lg transition-all duration-300"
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
        <FormContac type="corporative" />
      </Suspense>


      <Footer />
    </>
  );
};

export default Articulos;