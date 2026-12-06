import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ShoppingCart } from 'lucide-react';
import BottleImage from '../components/BottleImage';
import { flavors } from '../lib/data';
import { easing, springTap } from '../lib/animations';

export default function FlavorShowcase() {
  const [selectedFlavor, setSelectedFlavor] = useState(0);
  const flavor = flavors[selectedFlavor];

  return (
    <section id="flavors" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Dynamic Background — opacity-crossfaded layers (GPU-composited) */}
      <div className="absolute inset-0">
        {flavors.map((f) => (
          <motion.div
            key={f.id}
            className="absolute inset-0"
            style={{ backgroundColor: f.bgColor }}
            animate={{ opacity: flavor.id === f.id ? 1 : 0 }}
            transition={{ duration: 0.9, ease: easing }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: easing }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-semibold tracking-widest text-vilight-dark/50 uppercase mb-4">
            Tres Sabores
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-vilight-dark mb-4">
            Elige Tu <span className="text-gradient">Favorito</span>
          </h2>
          <p className="text-vilight-dark/60 max-w-lg mx-auto">
            Todos con L-Carnitina, todos naturales. Tú eliges con cuál disfrutar tu camino.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Bottle Display */}
          <motion.div
            className="relative flex items-center justify-center h-[380px] lg:h-[500px]"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Ambient glow — opacity-crossfaded layers */}
            <div className="absolute w-80 h-80">
              {flavors.map((f) => (
                <motion.div
                  key={f.id}
                  className="absolute inset-0 rounded-full blur-3xl"
                  style={{ backgroundColor: f.color }}
                  animate={{ opacity: flavor.id === f.id ? 0.3 : 0 }}
                  transition={{ duration: 0.9, ease: easing }}
                />
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={flavor.id}
                initial={{ opacity: 0, scale: 0.75, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.75, y: -30 }}
                transition={{ duration: 0.5, ease: easing }}
                className="relative z-10"
              >
                <BottleImage flavorId={flavor.id} size={240} animate glow />
              </motion.div>
            </AnimatePresence>

            {/* Ingredients floating tags */}
            <AnimatePresence>
              {flavor.ingredients.slice(0, 2).map((ing, i) => (
                <motion.div
                  key={`${flavor.id}-${ing}`}
                  initial={{ opacity: 0, x: i === 0 ? -20 : 20 }}
                  animate={{ opacity: 1, x: 0, y: [0, i === 0 ? -6 : 6, 0] }}
                  exit={{ opacity: 0 }}
                  transition={{
                    opacity: { duration: 0.4 },
                    y: { duration: 3 + i, repeat: Infinity, ease: 'easeInOut' },
                  }}
                  className="absolute"
                  style={{ [i === 0 ? 'left' : 'right']: '0', top: `${30 + i * 30}%` }}
                >
                  <div
                    className="px-3 py-1.5 rounded-xl text-xs font-semibold text-white shadow-lg"
                    style={{ backgroundColor: flavor.color }}
                  >
                    {ing}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Flavor Cards */}
          <div className="flex flex-col gap-4">
            {flavors.map((f, index) => {
              const isSelected = index === selectedFlavor;
              return (
                <motion.button
                  key={f.id}
                  onClick={() => setSelectedFlavor(index)}
                  aria-pressed={isSelected}
                  className={`relative text-left p-5 rounded-2xl border-2 transition-all duration-300 ${
                    isSelected
                      ? 'bg-white shadow-2xl'
                      : 'bg-white/50 border-transparent hover:bg-white/80 hover:shadow-md'
                  }`}
                  style={{ borderColor: isSelected ? f.color : 'transparent' }}
                  whileHover={{ scale: 1.015, y: -2 }}
                  whileTap={{ scale: 0.99 }}
                  transition={springTap}
                >
                  <div className="flex items-center gap-4">
                    {/* Bottle mini */}
                    <div
                      className="w-14 h-20 rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden"
                      style={{ backgroundColor: `${f.color}18` }}
                    >
                      <BottleImage flavorId={f.id} size={40} />
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="text-lg font-bold text-vilight-dark">{f.name}</h3>
                        {isSelected && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="w-6 h-6 rounded-full flex items-center justify-center"
                            style={{ backgroundColor: f.color }}
                          >
                            <Check size={13} className="text-white" />
                          </motion.div>
                        )}
                      </div>
                      <p className="text-sm text-vilight-dark/60">{f.description}</p>

                      <AnimatePresence>
                        {isSelected && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.35 }}
                            className="overflow-hidden mt-3"
                          >
                            <div className="flex flex-wrap gap-2">
                              {f.ingredients.map((ingredient) => (
                                <span
                                  key={ingredient}
                                  className="px-3 py-1 text-xs font-medium rounded-full"
                                  style={{ backgroundColor: `${f.color}15`, color: f.color }}
                                >
                                  {ingredient}
                                </span>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </motion.button>
              );
            })}

            {/* CTA */}
            <motion.a
              href="#shop"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mt-2 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl text-white font-semibold text-sm shadow-lg transition-all duration-300"
              style={{ backgroundColor: flavor.color }}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ opacity: { delay: 0.3 }, default: springTap }}
            >
              <ShoppingCart size={16} />
              Pedir Pack x12 — S/ 35
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
