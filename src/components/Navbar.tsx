import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingCart } from 'lucide-react';
import VilightLogo from './VilightLogo';

interface NavbarProps {
  cartCount: number;
  onCartOpen: () => void;
}

const navLinks = [
  { label: 'Inicio', href: '#home' },
  { label: 'Sabores', href: '#flavors' },
  { label: 'Beneficios', href: '#benefits' },
  { label: 'Reseñas', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
];

const announcements = [
  '🚚 Envíos a todo el Perú',
  '📦 Pack x12 — S/ 35',
  '💬 Pedidos por WhatsApp',
  '🔥 100% sabores naturales',
];

export default function Navbar({ cartCount, onCartOpen }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-xl border-b border-white/20 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      {/* Announcement strip */}
      <div className="hidden sm:block overflow-hidden bg-vilight-dark text-white">
        <motion.div
          className="flex items-center gap-10 py-1.5 whitespace-nowrap text-[11px] font-semibold tracking-wide"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        >
          {[...announcements, ...announcements, ...announcements].map((a, i) => (
            <span key={i} className="opacity-90">{a}</span>
          ))}
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <motion.a
            href="#home"
            className="flex items-center gap-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <VilightLogo height={30} />
          </motion.a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-vilight-dark/70 hover:text-vilight-dark transition-colors duration-200 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-vilight-pink group-hover:w-full transition-all duration-300 rounded-full" />
              </a>
            ))}
          </div>

          {/* CTA + Cart */}
          <div className="flex items-center gap-4">
            <motion.button
              onClick={onCartOpen}
              aria-label="Abrir carrito"
              className="relative p-2.5 rounded-xl text-vilight-dark/70 hover:text-vilight-dark hover:bg-vilight-dark/5 transition-all duration-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 w-5 h-5 bg-vilight-pink rounded-full text-white text-xs font-bold flex items-center justify-center"
                >
                  {cartCount}
                </motion.span>
              )}
            </motion.button>

            <motion.a
              href="#shop"
              className="hidden md:flex items-center px-5 py-2.5 bg-vilight-dark text-white text-sm font-semibold rounded-xl hover:bg-vilight-dark/90 transition-all duration-200"
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
            >
              Ordenar Ahora
            </motion.a>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden p-2.5 rounded-xl text-vilight-dark/70 hover:text-vilight-dark hover:bg-vilight-dark/5 transition-all duration-200"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden bg-white/95 backdrop-blur-xl border-t border-gray-100 overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-base font-medium text-vilight-dark/80 hover:text-vilight-dark transition-colors py-1"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#shop"
                className="mt-2 px-5 py-3 bg-vilight-dark text-white text-sm font-semibold rounded-xl text-center"
                onClick={() => setMobileOpen(false)}
              >
                Ordenar Ahora
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
