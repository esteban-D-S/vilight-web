import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Check, Zap, Leaf, Star } from 'lucide-react';
import { products, flavors } from '../lib/data';
import { CartItem } from '../types';
import { easing, springTap } from '../lib/animations';
import BottleImage from '../components/BottleImage';

interface ShopProps {
  cart: CartItem[];
  onAddToCart: (item: CartItem) => void;
  onCartOpen: () => void;
}

export default function Shop({ onAddToCart, onCartOpen }: ShopProps) {
  const [selectedFlavor, setSelectedFlavor] = useState(0);
  const [added, setAdded] = useState(false);
  const product = products[0];
  const flavor = flavors[selectedFlavor];

  const perks = [
    { icon: <Zap size={15} />, text: '500mg L-Carnitina' },
    { icon: <Leaf size={15} />, text: 'Solo 15 calorías' },
    { icon: <Star size={15} />, text: 'Sabores naturales' },
  ];

  const handleAddToCart = () => {
    onAddToCart({ product: { ...product, flavor: flavor.id }, quantity: 1, flavor: flavor.name });
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onCartOpen();
    }, 1200);
  };

  return (
    <section id="shop" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background — pointer-events-none so no click blocking */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-vilight-dark/[0.03] via-transparent to-vilight-pink/[0.05]" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: easing }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-semibold tracking-widest text-vilight-dark/50 uppercase mb-4">
            Tienda
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-vilight-dark mb-4">
            Consigue Tu <span className="text-gradient">VILIGHT</span>
          </h2>
          <p className="text-vilight-dark/60 max-w-md mx-auto">
            Elige tu sabor y empieza hoy. Coordinamos el envío a todo el Perú por WhatsApp.
          </p>
        </motion.div>

        {/* Product Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: easing }}
          className="grid lg:grid-cols-2 gap-0 items-stretch bg-white rounded-3xl shadow-2xl shadow-gray-200/60 overflow-hidden"
        >
          {/* Image side */}
          <div className="relative flex items-center justify-center min-h-[340px] lg:min-h-[500px] p-10">
            <div className="absolute inset-0 pointer-events-none">
              {flavors.map((f) => (
                <motion.div
                  key={f.id}
                  className="absolute inset-0"
                  style={{ backgroundColor: f.color }}
                  animate={{ opacity: flavor.id === f.id ? 0.09 : 0 }}
                  transition={{ duration: 0.7, ease: easing }}
                />
              ))}
            </div>
            <div className="absolute w-64 h-64 pointer-events-none">
              {flavors.map((f) => (
                <motion.div
                  key={f.id}
                  className="absolute inset-0 rounded-full blur-3xl"
                  style={{ backgroundColor: f.color }}
                  animate={{ opacity: flavor.id === f.id ? 0.25 : 0 }}
                  transition={{ duration: 0.7, ease: easing }}
                />
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={flavor.id}
                initial={{ opacity: 0, scale: 0.82, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.82, y: -18 }}
                transition={{ duration: 0.45, ease: easing }}
                className="relative z-10"
              >
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <BottleImage flavorId={flavor.id} size={200} animate={false} />
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* Badge */}
            <div className="absolute top-5 right-5 z-10 bg-vilight-pink text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
              🔥 Más vendido
            </div>
          </div>

          {/* Info side */}
          <div className="p-8 lg:p-12 flex flex-col justify-center">
            <span className="text-xs font-semibold tracking-widest text-vilight-dark/40 uppercase mb-2">
              Bebida funcional
            </span>
            <h3 className="text-3xl font-extrabold text-vilight-dark mb-3">
              {product.name}
            </h3>
            <p className="text-vilight-dark/60 mb-6 leading-relaxed">
              12 botellas de VILIGHT con L-Carnitina. Apoya la quema de grasa y te mantiene
              hidratado con sabores 100% naturales.
            </p>

            {/* Perks */}
            <div className="flex flex-wrap gap-2 mb-8">
              {perks.map((perk, i) => (
                <div
                  key={i}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-50 text-xs font-semibold text-vilight-dark/70 border border-gray-100"
                >
                  <span style={{ color: flavor.color }}>{perk.icon}</span>
                  {perk.text}
                </div>
              ))}
            </div>

            {/* Flavor Selector */}
            <div className="mb-8">
              <p className="text-sm font-semibold text-vilight-dark/70 mb-3">Elige tu sabor:</p>
              <div className="flex flex-wrap gap-3">
                {flavors.map((f, index) => (
                  <motion.button
                    key={f.id}
                    onClick={() => setSelectedFlavor(index)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 border-2 ${
                      selectedFlavor === index
                        ? 'text-white border-transparent shadow-md'
                        : 'bg-white text-vilight-dark/60 border-gray-100 hover:border-gray-200'
                    }`}
                    style={{
                      backgroundColor: selectedFlavor === index ? f.color : undefined,
                    }}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    transition={springTap}
                    aria-pressed={selectedFlavor === index}
                    type="button"
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: selectedFlavor === index ? 'white' : f.color }}
                    />
                    {f.name}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Price */}
            <div className="flex items-end gap-4 mb-6">
              <div>
                <p className="text-xs text-vilight-dark/40 mb-1">Precio del pack</p>
                <span className="text-5xl font-extrabold text-vilight-dark">S/ 35</span>
              </div>
              <div className="pb-1.5 text-xs text-vilight-dark/50 leading-relaxed">
                <div>≈ S/ 2.92 por botella</div>
                <div className="text-vilight-pink font-semibold">Envíos a todo el Perú por WhatsApp</div>
              </div>
            </div>

            {/* CTA */}
            <motion.button
              type="button"
              onClick={handleAddToCart}
              disabled={added}
              className={`w-full py-4 rounded-2xl font-bold text-base flex items-center justify-center gap-2 transition-all duration-300 shadow-lg ${
                added
                  ? 'bg-green-500 text-white'
                  : 'bg-vilight-dark text-white hover:bg-vilight-dark/90'
              }`}
              whileHover={!added ? { scale: 1.02, y: -2 } : {}}
              whileTap={!added ? { scale: 0.98 } : {}}
              transition={springTap}
            >
              <AnimatePresence mode="wait">
                {added ? (
                  <motion.span
                    key="added"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2"
                  >
                    <Check size={18} /> ¡Agregado al carrito!
                  </motion.span>
                ) : (
                  <motion.span
                    key="add"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2"
                  >
                    <ShoppingCart size={18} /> Agregar al carrito
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
