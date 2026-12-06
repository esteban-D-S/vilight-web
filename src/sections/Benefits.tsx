import { motion } from 'framer-motion';
import { Zap, Droplets, Leaf, Flame } from 'lucide-react';
import { benefits } from '../lib/data';
import { easing, staggerContainer, staggerItem } from '../lib/animations';

const iconMap: Record<string, React.ReactNode> = {
  Flame: <Flame size={28} />,
  Zap: <Zap size={28} />,
  Droplets: <Droplets size={28} />,
  Leaf: <Leaf size={28} />,
};

export default function Benefits() {
  return (
    <section id="benefits" className="relative py-24 lg:py-32 overflow-hidden">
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
            Por Qué VILIGHT
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-vilight-dark mb-4">
            Beneficios Que <span className="text-gradient">Importan</span>
          </h2>
          <p className="text-vilight-dark/60 max-w-lg mx-auto">
            Cada botella está elaborada para apoyar tu estilo de vida activo con ingredientes premium.
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {benefits.map((benefit, index) => {
            const colors = ['#FF7DAE', '#3FA9FF', '#FFD54A', '#FF7DAE'];
            const color = colors[index % colors.length];

            return (
              <motion.div
                key={benefit.id}
                variants={staggerItem}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="group relative p-6 lg:p-8 rounded-2xl bg-white border border-gray-100 hover:shadow-xl hover:shadow-gray-200/50 transition-shadow duration-300"
              >
                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${color}15`, color }}
                >
                  {iconMap[benefit.icon]}
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-vilight-dark mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-vilight-dark/60 leading-relaxed">
                  {benefit.description}
                </p>

                {/* Hover accent */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-1 rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ backgroundColor: color }}
                />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
