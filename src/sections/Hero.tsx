import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Flame, Zap, Star } from 'lucide-react';
import BottleImage from '../components/BottleImage';
import { flavors } from '../lib/data';
import { easing, springTap } from '../lib/animations';

const badges = [
  { icon: <Flame size={13} />, text: 'Quema grasa',      color: '#FF7DAE' },
  { icon: <Zap   size={13} />, text: 'L-Carnitina 500mg', color: '#3FA9FF' },
  { icon: <Star  size={13} />, text: 'Solo 15 cal',       color: '#FFD54A' },
];

/* Fruit emoji decorations per flavor */
const fruitDeco: Record<string, { emoji: string; items: { top: string; left?: string; right?: string; size: number; rotate: number }[] }> = {
  'toronja-rosa': { emoji: '🍊', items: [
    { top: '62%', left: '8%',  size: 54, rotate: -15 },
    { top: '75%', left: '22%', size: 40, rotate:  10 },
    { top: '55%', right:'5%',  size: 36, rotate:  20 },
  ]},
  'arandano': { emoji: '🫐', items: [
    { top: '60%', left: '10%', size: 50, rotate: -10 },
    { top: '72%', left: '24%', size: 36, rotate:  15 },
    { top: '58%', right: '6%', size: 32, rotate: -20 },
  ]},
  'maracuya': { emoji: '🍋', items: [
    { top: '63%', left: '8%',  size: 52, rotate: -12 },
    { top: '74%', left: '20%', size: 38, rotate:  8  },
    { top: '56%', right: '4%', size: 34, rotate:  18 },
  ]},
};

/* Fan positions: index 0 = center, 1 = right, 2 = left */
const fanPositions = [
  { x: 0,    y: 0,   rotate: 0,  scale: 1.08, z: 30, brightness: 1    },
  { x: 115,  y: 35,  rotate: 9,  scale: 0.76, z: 10, brightness: 0.82 },
  { x: -115, y: 35,  rotate: -9, scale: 0.76, z: 10, brightness: 0.82 },
];

export default function Hero() {
  const [selected, setSelected] = useState(0);
  const [auto, setAuto] = useState(true);

  /* Auto-rotate every 4s unless user interacted */
  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setSelected(p => (p + 1) % 3), 4000);
    return () => clearInterval(t);
  }, [auto]);

  const activeFlavor = flavors[selected];
  const deco = fruitDeco[activeFlavor.id];

  const handleSelect = (i: number) => {
    setAuto(false);
    setSelected(i);
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* ── Animated background: opacity-crossfaded layers per flavor (GPU-composited) ── */}
      <div className="absolute inset-0 pointer-events-none">
        {flavors.map((f) => (
          <motion.div
            key={f.id}
            className="absolute inset-0"
            style={{
              background: `radial-gradient(ellipse at 65% 50%, ${f.color}28 0%, transparent 62%), radial-gradient(ellipse at 20% 30%, ${f.color}12 0%, transparent 55%)`,
            }}
            animate={{ opacity: activeFlavor.id === f.id ? 1 : 0 }}
            transition={{ duration: 1, ease: easing }}
          />
        ))}
      </div>
      {/* ── Floating particles ── */}
      {[...Array(6)].map((_, i) => (
        <motion.div key={i} className="absolute rounded-full pointer-events-none"
          style={{ width: 4 + i * 2, height: 4 + i * 2, backgroundColor: flavors[i % 3].color,
            left: `${8 + i * 14}%`, top: `${18 + (i % 3) * 22}%`, opacity: 0.12 }}
          animate={{ y: [0, -20, 0], opacity: [0.08, 0.18, 0.08] }}
          transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.7 }}
        />
      ))}

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-20 pt-32 w-full">
        <div className="grid lg:grid-cols-2 gap-8 items-center">

          {/* ══ TEXT SIDE ══ */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: easing }}
            className="text-center lg:text-left"
          >
            {/* Flavor pill */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/85 backdrop-blur-sm border border-gray-100 shadow-sm mb-6"
            >
              <motion.span className="w-2.5 h-2.5 rounded-full"
                animate={{ backgroundColor: activeFlavor.color }}
                transition={{ duration: 0.6 }}
              />
              <motion.span
                key={activeFlavor.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-xs font-semibold text-vilight-dark/65 tracking-wide"
              >
                Sabor {activeFlavor.name} disponible
              </motion.span>
            </motion.div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-[68px] font-extrabold text-vilight-dark leading-[1.06] mb-5">
              Adelgaza
              <br />
              <span style={{
                background: 'linear-gradient(90deg,#FF7DAE 0%,#3FA9FF 50%,#FFD54A 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                sin dejar de
              </span>
              <br />
              disfrutar.
            </h1>

            <p className="text-base lg:text-lg text-vilight-dark/55 max-w-lg mx-auto lg:mx-0 mb-7 leading-relaxed">
              VILIGHT es la bebida con <strong className="text-vilight-dark/80 font-semibold">L-Carnitina</strong> que apoya la quema
              de grasa mientras te hidrata con sabores naturales irresistibles.
            </p>

            {/* Badges */}
            <div className="flex flex-wrap gap-2.5 justify-center lg:justify-start mb-8">
              {badges.map((b, i) => (
                <motion.div key={i}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.35 + i * 0.08 }}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/75 border border-gray-100 text-xs font-semibold shadow-sm"
                >
                  <span style={{ color: b.color }}>{b.icon}</span>
                  <span className="text-vilight-dark/70">{b.text}</span>
                </motion.div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <motion.a href="#shop"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-vilight-dark text-white font-bold rounded-2xl hover:bg-vilight-dark/90 transition-all shadow-xl shadow-vilight-dark/20 text-base"
                whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.97 }} transition={springTap}
              >
                Pedir ahora — S/ 35 <ArrowRight size={17} />
              </motion.a>
              <motion.a href="#flavors"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/80 backdrop-blur-sm text-vilight-dark font-semibold rounded-2xl border border-gray-200 hover:bg-white transition-all text-base"
                whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.97 }} transition={springTap}
              >
                Ver sabores
              </motion.a>
            </div>
          </motion.div>

          {/* ══ BOTTLES SIDE ══ */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-center justify-center"
          >
            <div className="relative w-full h-[480px] lg:h-[580px]">

              {/* Big glow behind active bottle */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 pointer-events-none">
                {flavors.map((f) => (
                  <motion.div
                    key={f.id}
                    className="absolute inset-0 rounded-full blur-3xl"
                    style={{ backgroundColor: f.color }}
                    animate={{ opacity: activeFlavor.id === f.id ? 0.28 : 0 }}
                    transition={{ duration: 0.9, ease: easing }}
                  />
                ))}
              </div>

              {/* Fruit decorations */}
              <AnimatePresence mode="wait">
                <motion.div key={activeFlavor.id}
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 pointer-events-none"
                >
                  {deco.items.map((item, i) => (
                    <motion.span
                      key={i}
                      className="absolute select-none"
                      style={{ top: item.top, left: item.left, right: item.right,
                        fontSize: item.size, lineHeight: 1,
                        transform: `rotate(${item.rotate}deg)`,
                        filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.12))',
                        zIndex: 5,
                      }}
                      initial={{ opacity: 0, scale: 0.6 }}
                      animate={{ opacity: 0.85, scale: 1 }}
                      transition={{ delay: i * 0.1, duration: 0.45 }}
                    >
                      {deco.emoji}
                    </motion.span>
                  ))}
                </motion.div>
              </AnimatePresence>

              {/* ── Three bottles ── */}
              <div className="absolute inset-0 flex items-center justify-center">
                {flavors.map((flavor, index) => {
                  const adjustedIdx = (index - selected + 3) % 3;
                  const pos = fanPositions[adjustedIdx];
                  const isCenter = adjustedIdx === 0;

                  return (
                    <motion.div
                      key={flavor.id}
                      className="absolute cursor-pointer"
                      animate={{
                        x: pos.x,
                        y: pos.y,
                        rotate: pos.rotate,
                        scale: pos.scale,
                        zIndex: pos.z,
                        filter: `brightness(${pos.brightness})`,
                      }}
                      transition={{ type: 'spring', stiffness: 220, damping: 28 }}
                      onClick={() => handleSelect(index)}
                      whileHover={!isCenter ? { scale: pos.scale * 1.06, filter: 'brightness(1)' } : {}}
                    >
                      <BottleImage
                        flavorId={flavor.id}
                        size={isCenter ? 185 : 155}
                        glow={isCenter}
                      />

                      {/* Active ring */}
                      {isCenter && (
                        <motion.div
                          layoutId="activeRing"
                          className="absolute -inset-3 rounded-full border-2 opacity-30 pointer-events-none"
                          style={{ borderColor: flavor.color }}
                          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        />
                      )}
                    </motion.div>
                  );
                })}
              </div>

              {/* ── Floating chips ── */}
              <motion.div
                className="absolute top-8 right-2 lg:right-6 z-40"
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="bg-white/92 backdrop-blur-sm px-4 py-2 rounded-2xl shadow-lg border border-white/60 text-xs font-semibold text-vilight-dark whitespace-nowrap">
                  🔥 Pack x12 · S/ 35
                </div>
              </motion.div>

              <motion.div
                className="absolute bottom-16 right-2 lg:right-4 z-40"
                animate={{ y: [0, 7, 0] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              >
                <div className="bg-white/92 backdrop-blur-sm px-4 py-2 rounded-2xl shadow-lg border border-white/60 text-xs font-semibold text-vilight-dark whitespace-nowrap">
                  💪 L-Carnitina 500mg
                </div>
              </motion.div>

              {/* ── Flavor dots selector ── */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-3 z-40">
                {flavors.map((flavor, i) => (
                  <motion.button
                    key={flavor.id}
                    onClick={() => handleSelect(i)}
                    aria-label={`Ver sabor ${flavor.name}`}
                    aria-pressed={i === selected}
                    className="rounded-full transition-all duration-300"
                    style={{
                      width: i === selected ? 28 : 10,
                      height: 10,
                      backgroundColor: flavor.color,
                      opacity: i === selected ? 1 : 0.38,
                    }}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    transition={springTap}
                  />
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
