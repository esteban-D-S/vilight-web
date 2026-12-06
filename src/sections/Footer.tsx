import { motion } from 'framer-motion';
import { Instagram, Facebook, MapPin, Phone } from 'lucide-react';
import { easing } from '../lib/animations';
import VilightLogo from '../components/VilightLogo';

const socialLinks = [
  { icon: <Instagram size={20} />, href: 'https://www.instagram.com/vilight.pe', label: 'Instagram' },
  { icon: <Facebook size={20} />, href: 'https://www.facebook.com/vilight.pe/', label: 'Facebook' },
];

const footerLinks = [
  {
    title: 'Producto',
    links: [
      { label: 'Sabores', href: '#flavors' },
      { label: 'Beneficios', href: '#benefits' },
      { label: 'Ingredientes', href: '#ingredients' },
      { label: 'Tienda', href: '#shop' },
    ],
  },
  {
    title: 'Soporte',
    links: [
      { label: 'Preguntas Frecuentes', href: '#faq' },
      { label: 'Contacto', href: 'https://wa.me/51980775828' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative bg-vilight-dark text-white overflow-hidden">
      {/* Top gradient line */}
      <div className="h-1 gradient-bg" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: easing }}
            className="lg:col-span-2"
          >
            <div className="flex items-center gap-2 mb-6">
              <VilightLogo height={28} />
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-sm mb-6">
              Bebidas funcionales refrescantes con L-Carnitina. Elaboradas para quienes
              viven activamente y beben conscientemente.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <a
                href="https://wa.me/51980775828"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-white/50 hover:text-white transition-colors"
              >
                <Phone size={16} />
                +51 980 775 828
              </a>
              <div className="flex items-center gap-3 text-sm text-white/50">
                <MapPin size={16} />
                Perú · Envíos a nivel nacional
              </div>
            </div>
          </motion.div>

          {/* Links */}
          {footerLinks.map((group, groupIndex) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: groupIndex * 0.1, ease: easing }}
            >
              <h4 className="text-sm font-semibold text-white mb-4">
                {group.title}
              </h4>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-white/50 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} VILIGHT. Todos los derechos reservados.
          </p>

          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                aria-label={social.label}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
