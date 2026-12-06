import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const handleClick = () => {
    const message = encodeURIComponent(
      '¡Hola! Estoy interesado en ordenar VILIGHT. ¿Me puedes ayudar con mi pedido?'
    );
    window.open(`https://wa.me/51980775828?text=${message}`, '_blank');
  };

  return (
    <motion.button
      onClick={handleClick}
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-green-500 rounded-full shadow-lg shadow-green-500/30 flex items-center justify-center text-white hover:bg-green-600 transition-colors"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, duration: 0.5, type: 'spring' }}
      whileHover={{ scale: 1.1, y: -2 }}
      whileTap={{ scale: 0.95 }}
    >
      <MessageCircle size={24} />
      <span className="absolute -top-1 -right-1 w-4 h-4 bg-vilight-pink rounded-full border-2 border-white" />
    </motion.button>
  );
}
