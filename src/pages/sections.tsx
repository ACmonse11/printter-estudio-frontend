import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const ServicesSection = () => {
  return (

    <div className="py-50">
      <div className="max-w-7xl mx-auto text-center px-6">
        <h2 className="text-4xl font-extrabold mb-6 text-teal-500">
          Nuestros Servicios
        </h2>
        <p className="text-lg text-[#917879] mb-12">
          Ofrecemos soluciones personalizadas en diversas áreas para cubrir todas tus necesidades.
        </p>

        {/* Contenedor de las categorías */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Social */}
          
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white p-10 rounded-lg shadow-lg border-l-8 border-teal-500 text-center hover:shadow-2xl transition-all"
          >
              <Link
              to="/social"
              className="text-teal-600 font-semibold"
            >
            <h3 className="text-2xl font-bold text-[#917879] mb-4">Social</h3>
            <p className="text-gray-700 mb-4">
              Crea momentos inolvidables con nuestros productos personalizados para eventos sociales.
            </p>
          
            </Link>
          </motion.div>

          {/* Corporativo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white p-10 rounded-lg shadow-lg border-l-8 border-blue-500 text-center hover:shadow-2xl transition-all"
          >
            <h3 className="text-2xl font-bold text-[#917879] mb-4">Corporativo</h3>
            <p className="text-gray-700 mb-4">
              Potencia tu marca con regalos y artículos promocionales diseñados para empresas.
            </p>
            <Link
              to="/corporativo"
              className="text-blue-600 font-semibold hover:underline"
            >
              Ver más →
            </Link>
          </motion.div>

          {/* Textil */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white p-10 rounded-lg shadow-lg border-l-8 border-green-500 text-center hover:shadow-2xl transition-all"
          >
            <h3 className="text-2xl font-bold text-[#917879] mb-4">Textil</h3>
            <p className="text-gray-700 mb-4">
              Personaliza prendas y accesorios con la mejor calidad en bordados y estampados.
            </p>
            <Link
              to="/textil"
              className="text-green-600 font-semibold hover:underline"
            >
              Ver más →
            </Link>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default ServicesSection;
