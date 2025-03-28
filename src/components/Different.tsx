import { motion } from "framer-motion";

const Different = () => {
  return (
    <>
      {/* Por qué somos diferentes */}
      <div id="diferencia" className="py-16">
        <div className="max-w-7xl mx-auto text-center px-6">
          <motion.h2
            className="text-4xl font-extrabold text-blacks mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            ¿Por qué somos diferentes?
          </motion.h2>
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            {/* Tarjeta 1 */}
            <div className="relative bg-[#ffffff] p-12 rounded-lg shadow-xl hover:shadow-2xl transform transition-all duration-500 ease-in-out">
              <div className="absolute top-[-40px] left-[-40px] w-20 h-20 bg-[#5b4e4f] text-white rounded-full flex items-center justify-center border-4 border-white">
                <i className="fas fa-cogs text-2xl"></i>{" "}
              </div>
              <motion.h3
                className="text-3xl font-extrabold text-[#5b4e4f] mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                Personalización Total
              </motion.h3>
              <motion.div
                className="text-gray-800 opacity-0 absolute inset-0 flex items-center justify-center p-6 rounded-lg bg-black bg-opacity-70"
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
              >
                <p className="text-white text-center text-xl px-8">
                  Haz de cada regalo una obra única. Personaliza nuestros
                  productos según tu estilo y tus necesidades.
                </p>
              </motion.div>
            </div>
            <div className="relative bg-[#ffffff] p-12 rounded-lg shadow-xl hover:shadow-2xl transform transition-all duration-500 ease-in-out">
              <div className="absolute top-[-40px] left-[-40px] w-20 h-20 bg-[#5b4e4f] text-white rounded-full flex items-center justify-center border-4 border-white">
                <i className="fas fa-gift text-2xl"></i>{" "}
              </div>
              <motion.h3
                className="text-3xl font-extrabold text-[#5b4e4f] mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                Productos Exclusivos
              </motion.h3>
              <motion.div
                className="text-gray-800 opacity-0 absolute inset-0 flex items-center justify-center p-6 rounded-lg bg-black bg-opacity-70"
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
              >
                <p className="text-white text-center text-xl px-8">
                  Materiales de alta calidad que no solo se ven increíbles, sino
                  que duran y ofrecen funcionalidad sin igual.
                </p>
              </motion.div>
            </div>
            <div className="relative bg-[#ffffff] p-12 rounded-lg shadow-xl hover:shadow-2xl transform transition-all duration-500 ease-in-out">
              <div className="absolute top-[-40px] left-[-40px] w-20 h-20 bg-[#5b4e4f] text-white rounded-full flex items-center justify-center border-4 border-white">
                <i className="fas fa-headset text-2xl"></i>{" "}
              </div>
              <motion.h3
                className="text-3xl font-extrabold text-[#5b4e4f] mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                Atención al Cliente
              </motion.h3>
              <motion.div
                className="text-gray-800 opacity-0 absolute inset-0 flex items-center justify-center p-6 rounded-lg bg-black bg-opacity-70"
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
              >
                <p className="text-white text-center text-xl px-8">
                  Cada cliente es especial para nosotros, y queremos que tu
                  experiencia sea perfecta.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default Different;
