import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import portadacor from "../assets/img/corporative/pagecorporative.png";
// import kit5 from "../assets/img/corporative/17.jpg";
import kit1 from "../assets/img/corporative/18.jpg";
import kit7 from "../assets/img/corporative/19.jpg";
import kit2 from "../assets/img/corporative/20.jpg";
import promoSVG from "../assets/img/corporative/18-example.svg";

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

const Corporative = () => {
  return (
    <>
      <Navbar />
      <div
        className="min-h-screen flex items-center justify-center bg-gray-100 text-black py-16"
        style={{
          backgroundImage: `url(${portadacor})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black opacity-70"></div>

        <div className="id container mx-auto px-6 py-20 flex flex-col items-center text-white relative z-10">
          <div className="text-center">
            <motion.h1
              className="text-5xl lg:text-6xl font-extrabold mb-6 drop-shadow-lg"
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Promocionales Corporativos
            </motion.h1>

            <motion.p
              className="text-[20px] text-center mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 1 }}
            >
              Descubre cómo un detalle puede mejorar la relación y experiencia
              con tus clientes, proveedores e invitados.
            </motion.p>
            <a href="#products">
              <motion.button
                className="bg-transparent text-white px-8 py-4 rounded-lg font-bold text-lg border-2 border-white hover:bg-white hover:text-gray-900 transition duration-300 cursor-pointer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                Ver más
              </motion.button>
            </a>
          </div>
        </div>
      </div>

      <Section id="productos">
        <div className="max-w-7xl mx-auto text-center px-6 ">
          <h2
            id="products"
            className="text-4xl font-extrabold mb-6 text-[#000000] scroll-mt-50"
          >
            Galería de Productos
          </h2>
          <p className="text-xl text-gray-700 mb-12">
            Echa un vistazo a algunos de nuestros productos personalizados más
            populares.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[promoSVG, kit1, kit7, kit2].map((img, index) => (
              <motion.div
                key={index}
                className="flex flex-col rounded-lg overflow-hidden shadow-lg transition-all hover:shadow-xl"
                whileHover={{ y: -5 }}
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

      <Section id="servicios">
        <div className="max-w-7xl mx-auto text-center px-6">
          <h2 className="text-4xl font-extrabold mb-6 text-[#000000]">
            Servicios Corporativos
          </h2>
          <p className="text-xl text-gray-700 mb-12">
            Ofrecemos una variedad de soluciones para tu empresa.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Kits",
                desc: "Nos encargamos de armar todos los kits que necesites.",
              },
              {
                title: "Reconocimientos",
                desc: "Herramientas para aumentar el compromiso y rendimiento.",
              },
              {
                title: "Agendas",
                desc: "Desde un regalo de bienvenida hasta eventos importantes.",
              },
              {
                title: "Artículos Promocionales",
                desc: "Fortalece la identidad de tu marca con nuestros productos.",
              },
              {
                title: "Papelería Corporativa",
                desc: "Elementos gráficos que representan a tu empresa profesionalmente.",
              },
              {
                title: "Regalos Corporativos",
                desc: "Personalizamos cada detalle con la identidad de tu empresa.",
              },
              {
                title: "Cajas Personalizadas",
                desc: "Cajas y empaques personalizados para tus envíos.",
              },
              {
                title: "Señalética",
                desc: "Impresión de señalización y decoración para empresas.",
              },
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

      <FormContac type="corporative" />

      <Footer />
    </>
  );
};

export default Corporative;
