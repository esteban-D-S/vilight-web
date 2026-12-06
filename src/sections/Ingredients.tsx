import { motion } from 'framer-motion';
import { easing, staggerContainer, staggerItem } from '../lib/animations';

const ingredients = [
  {
    id: 'l-carnitine',
    name: 'L-Carnitina',
    description: 'Un derivado de aminoácidos que apoya la producción de energía transportando ácidos grasos a las mitocondrias celulares.',
    dosage: '500mg',
    color: '#FF7DAE',
  },
  {
    id: 'natural-flavors',
    name: 'Sabores Naturales',
    description: 'Extractos de frutas reales de Toronja Rosa, Arándano y Maracuyá para un sabor auténtico.',
    dosage: 'Premium',
    color: '#3FA9FF',
  },
  {
    id: 'vitamins',
    name: 'Vitaminas',
    description: 'Vitaminas esenciales B6, B12 y C para apoyar tu sistema inmunológico y metabolismo energético.',
    dosage: '100% VD',
    color: '#FFD54A',
  },
];

export default function Ingredients() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: easing }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-semibold tracking-widest text-vilight-dark/50 uppercase mb-4">
            Dentro de Cada Botella
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-vilight-dark mb-4">
            Ingredientes <span className="text-gradient">Premium</span>
          </h2>
          <p className="text-vilight-dark/60 max-w-lg mx-auto">
            Ingredientes cuidadosamente seleccionados para impulsar tu estilo de vida activo.
          </p>
        </motion.div>

        {/* Timeline */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="relative"
        >
          {/* Connector Line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-vilight-pink via-vilight-blue to-vilight-yellow" />

          <div className="space-y-12 lg:space-y-0">
            {ingredients.map((ingredient, index) => {
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={ingredient.id}
                  variants={staggerItem}
                  className={`relative lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center ${
                    index > 0 ? 'lg:mt-16' : ''
                  }`}
                >
                  {/* Content */}
                  <div
                    className={`${isLeft ? 'lg:text-right lg:pr-16' : 'lg:order-2 lg:pl-16'}`}
                  >
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="p-6 lg:p-8 rounded-2xl bg-white border border-gray-100 hover:shadow-xl transition-shadow duration-300"
                    >
                      <div className={`flex items-center gap-3 mb-3 ${isLeft ? 'lg:justify-end' : ''}`}>
                        <span
                          className="inline-flex items-center justify-center w-10 h-10 rounded-xl text-white text-sm font-bold"
                          style={{ backgroundColor: ingredient.color }}
                        >
                          {index + 1}
                        </span>
                        <span
                          className="text-xs font-semibold px-3 py-1 rounded-full"
                          style={{
                            backgroundColor: `${ingredient.color}15`,
                            color: ingredient.color,
                          }}
                        >
                          {ingredient.dosage}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-vilight-dark mb-2">
                        {ingredient.name}
                      </h3>
                      <p className="text-sm text-vilight-dark/60 leading-relaxed">
                        {ingredient.description}
                      </p>
                    </motion.div>
                  </div>

                  {/* Center dot */}
                  <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center justify-center">
                    <motion.div
                      className="w-4 h-4 rounded-full border-4 border-white shadow-lg"
                      style={{ backgroundColor: ingredient.color }}
                      whileInView={{ scale: [0, 1.2, 1] }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                    />
                  </div>

                  {/* Empty side for grid balance */}
                  <div className={`hidden lg:block ${isLeft ? 'lg:order-2' : ''}`} />
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
