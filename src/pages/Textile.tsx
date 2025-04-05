import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import portadatextil from "../assets/img/texttil/pagetextile.png";
import tote from "../assets/img/texttil/23.jpg";
import shirtwhite from "../assets/img/texttil/24.jpg";
import shirblack from "../assets/img/texttil/25.jpg";
import towels from "../assets/img/texttil/26.jpg";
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
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  exit: { opacity: 0, y: -50, transition: { duration: 0.5 } },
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
      exit="exit"
    >
      {children}
    </motion.div>
  );
};

const Textile = () => {
  const [showMore, setShowMore] = useState(false);

  const handleClick = () => {
    setShowMore(!showMore);
  };

  return (
    <>
      <Navbar />
      {/* Sección de bienvenida */}
      <div
        className="min-h-screen flex items-center justify-center bg-gradient-to-r from-[#CCBAB1] to-[#D9D9D9] relative"
        style={{
          backgroundImage: `url(${portadatextil})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black opacity-70"></div>

        <div className="id container mx-auto px-6 py-20 flex flex-col items-center text-white relative z-10">
          <motion.h1
            className="text-5xl lg:text-6xl font-extrabold mb-6 drop-shadow-lg"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl font-extrabold mb-6 drop-shadow-lg">
              Productos Textiles
            </h1>
          </motion.h1>
          <motion.p
            className="text-[20px] text-center mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 1 }}
          >
            Los textiles son esenciales para el uso y el público al que se
            destinan.
          </motion.p>
          <a href="#product">
          <motion.button
            className="bg-transparent text-white px-8 py-4 rounded-lg font-bold text-lg border-2 border-white hover:bg-white hover:text-gray-900 transition duration-300 cursor-pointer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleClick}
          >
            Ver más
          </motion.button>
          </a>
        </div>
      </div>

      {/* Sección de Productos con animaciones */}
      <Section id="productos">
        <div className="max-w-7xl mx-auto text-center px-6">
          <h2 id="product" className="text-4xl font-extrabold mb-6 text-[#5b4e4f] scroll-mt-50">
            Galería de Productos
          </h2>
          <p className="text-xl text-gray-700 mb-12">
            Echa un vistazo a algunos de nuestros productos personalizados más
            populares. Cada uno ha sido diseñado para hacer tu regalo aún más
            especial.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[tote, shirtwhite, shirblack, towels].map((img, index) => (
              <motion.div
                key={index}
                className="flex flex-col rounded-lg overflow-hidden shadow-lg hover:shadow-xl"
                whileHover={{ y: -5 }}
                variants={fadeInVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false }}
              >
                <div 
                  className="w-full h-64 bg-cover bg-center"
                  style={{ backgroundImage: `url(${img})` }}
                ></div>
                <div className="p-4 bg-white">
                  <a
                    href="https://wa.me/5219833110283"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full bg-[#575656] text-white py-3 px-6 rounded-lg font-bold text-lg hover:bg-[#3c3332] transition duration-300 text-center"
                  >
                    Ver Catálogo
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      <Different />

      {/* Sección de Servicios con animaciones */}
      <Section id="servicios">
        <div className="max-w-7xl mx-auto text-center px-6">
          <h2 className="text-4xl font-extrabold mb-6 text-[#5b4e4f]">
            Servicios Textil
          </h2>
          <p className="text-xl text-gray-700 mb-12">
            Ofrecemos una variedad de soluciones para satisfacer las necesidades
            de tu empresa, siempre con el objetivo de ayudarte a destacar y
            lograr tus objetivos.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Uniformes corporativos",
                desc: "Empresariales, casuales, industriales, medicos, chef"
              },
              {
                title: "Uniformes deportivos",
                desc: "Dry fit, full print"
              },
              {
                title: "Uniformes escolares",
                desc: "Playeras, chamarras, hoodies"
              },
              {
                title: "Toallas de microfibra",
                desc: "Hoteles, eventos deportivos, gimnasios, ecoturismo, spa, escuelas de natación, retiros, conciertos"
              },
              {
                title: "Playeras de campaña",
                desc: "Playeras de campaña politica o social"
              },
              {
                title: "Lonas",
                desc: "Impresión Offset en gran formato"
              },
              {
                title: "Bolsas de manta",
                desc: "Tote bags"
              },
              {
                title: "Bolsas ecologicas",
                desc: "Para publicidad"
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                className="bg-white p-8 rounded-lg shadow-lg"
                variants={fadeInVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false }}
              >
                <h3 className="text-2xl font-extrabold text-[#5b4e4f] mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-700 mb-4">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      <FormContac type="Textile" />
      <Footer />
    </>
  );
};

export default Textile;