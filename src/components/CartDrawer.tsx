import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, Trash2, ShoppingBag, MessageCircle, User, MapPin, Phone, FileText } from 'lucide-react';
import { CartItem } from '../types';
import { flavors } from '../lib/data';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (index: number, delta: number) => void;
  onRemove: (index: number) => void;
}

interface CustomerData {
  nombre: string;
  direccion: string;
  distrito: string;
  celular: string;
  referencia: string;
}

const emptyCustomer: CustomerData = {
  nombre: '',
  direccion: '',
  distrito: '',
  celular: '',
  referencia: '',
};

export default function CartDrawer({ isOpen, onClose, cart, onUpdateQuantity, onRemove }: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'form'>('cart');
  const [customer, setCustomer] = useState<CustomerData>(emptyCustomer);
  const [errors, setErrors] = useState<Partial<CustomerData>>({});

  const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const handleClose = () => {
    setStep('cart');
    onClose();
  };

  const validate = (): boolean => {
    const e: Partial<CustomerData> = {};
    if (!customer.nombre.trim())    e.nombre    = 'Requerido';
    if (!customer.direccion.trim()) e.direccion = 'Requerido';
    if (!customer.distrito.trim())  e.distrito  = 'Requerido';
    if (!customer.celular.trim())   e.celular   = 'Requerido';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleCheckout = () => {
    if (!validate()) return;

    const items = cart
      .map(item => `  • ${item.product.name} (${item.flavor}) x${item.quantity} — S/ ${(item.product.price * item.quantity).toFixed(2)}`)
      .join('\n');

    const ref = customer.referencia.trim() ? `\n📌 Referencia: ${customer.referencia}` : '';

    const message =
      `¡Hola VILIGHT! 🛒 Quiero hacer un pedido:\n\n` +
      `📦 *PEDIDO:*\n${items}\n\n` +
      `💰 *Total: S/ ${total.toFixed(2)}*\n\n` +
      `👤 *DATOS DE ENTREGA:*\n` +
      `  • Nombre: ${customer.nombre}\n` +
      `  • Celular: ${customer.celular}\n` +
      `  • Dirección: ${customer.direccion}\n` +
      `  • Distrito: ${customer.distrito}${ref}\n\n` +
      `¡Gracias! 🙏`;

    window.open(`https://wa.me/51980775828?text=${encodeURIComponent(message)}`, '_blank');
  };

  const field = (
    key: keyof CustomerData,
    label: string,
    icon: React.ReactNode,
    placeholder: string,
    optional = false,
  ) => (
    <div>
      <label className="flex items-center gap-1.5 text-xs font-semibold text-vilight-dark/70 mb-1.5">
        <span className="text-vilight-pink">{icon}</span>
        {label}
        {optional && <span className="text-vilight-dark/30 font-normal">(opcional)</span>}
      </label>
      <input
        type="text"
        value={customer[key]}
        onChange={e => {
          setCustomer(prev => ({ ...prev, [key]: e.target.value }));
          if (errors[key]) setErrors(prev => ({ ...prev, [key]: undefined }));
        }}
        placeholder={placeholder}
        className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-vilight-dark placeholder-vilight-dark/30 outline-none transition-all duration-200 focus:border-vilight-pink focus:ring-2 focus:ring-vilight-pink/20 ${
          errors[key] ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-gray-50'
        }`}
      />
      {errors[key] && <p className="text-xs text-red-500 mt-1">{errors[key]}</p>}
    </div>
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50"
            onClick={handleClose}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 26, stiffness: 220 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
              <div className="flex items-center gap-3">
                {step === 'form' ? (
                  <button
                    onClick={() => setStep('cart')}
                    className="text-sm font-medium text-vilight-dark/50 hover:text-vilight-dark transition-colors"
                  >
                    ← Volver
                  </button>
                ) : (
                  <>
                    <ShoppingBag size={20} className="text-vilight-dark" />
                    <h2 className="text-lg font-bold text-vilight-dark">Tu Carrito</h2>
                    <span className="px-2.5 py-0.5 bg-vilight-dark/5 rounded-full text-xs font-semibold text-vilight-dark/70">
                      {cart.length}
                    </span>
                  </>
                )}
              </div>
              <button
                onClick={handleClose}
                aria-label="Cerrar carrito"
                className="p-2 rounded-xl hover:bg-gray-100 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* ── STEP 1: Cart items ── */}
            <AnimatePresence mode="wait">
              {step === 'cart' && (
                <motion.div
                  key="cart"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.22 }}
                  className="flex-1 overflow-y-auto p-6"
                >
                  {cart.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-center">
                      <ShoppingBag size={52} className="text-gray-200 mb-4" />
                      <p className="text-vilight-dark/50 font-medium">Tu carrito está vacío</p>
                      <p className="text-sm text-vilight-dark/35 mt-1">Agrega un pack de VILIGHT para empezar</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {cart.map((item, index) => {
                        const flavorColor = flavors.find(f => f.name === item.flavor)?.color ?? '#FF7DAE';
                        return (
                          <motion.div
                            key={`${item.product.id}-${item.flavor}-${index}`}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, x: 50 }}
                            className="flex gap-4 p-4 rounded-2xl bg-gray-50"
                          >
                            <div
                              className="w-12 h-12 rounded-xl flex-shrink-0"
                              style={{ backgroundColor: `${flavorColor}25` }}
                            >
                              <div className="w-full h-full rounded-xl" style={{ backgroundColor: `${flavorColor}60` }} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="text-sm font-semibold text-vilight-dark">{item.product.name}</h4>
                              <p className="text-xs font-medium mt-0.5" style={{ color: flavorColor }}>{item.flavor}</p>
                              <p className="text-sm font-bold text-vilight-dark mt-1">
                                S/ {(item.product.price * item.quantity).toFixed(2)}
                              </p>
                            </div>
                            <div className="flex flex-col items-end gap-2">
                              <button
                                onClick={() => onRemove(index)}
                                aria-label={`Eliminar ${item.product.name} (${item.flavor})`}
                                className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors"
                              >
                                <Trash2 size={14} />
                              </button>
                              <div className="flex items-center gap-1 bg-white rounded-lg p-0.5 shadow-sm">
                                <button
                                  onClick={() => onUpdateQuantity(index, -1)}
                                  aria-label="Disminuir cantidad"
                                  className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-gray-50"
                                >
                                  <Minus size={12} />
                                </button>
                                <span className="w-6 text-center text-xs font-semibold">{item.quantity}</span>
                                <button
                                  onClick={() => onUpdateQuantity(index, 1)}
                                  aria-label="Aumentar cantidad"
                                  className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-gray-50"
                                >
                                  <Plus size={12} />
                                </button>
                              </div>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  )}
                </motion.div>
              )}

              {/* ── STEP 2: Customer form ── */}
              {step === 'form' && (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.22 }}
                  className="flex-1 overflow-y-auto p-6"
                >
                  <p className="text-sm text-vilight-dark/60 mb-6 leading-relaxed">
                    Completa tus datos para coordinar la entrega. Se enviará todo al WhatsApp de VILIGHT.
                  </p>
                  <div className="space-y-4">
                    {field('nombre',    'Nombre completo',        <User size={13} />,       'Ej: María García López')}
                    {field('celular',   'Número de celular',      <Phone size={13} />,      'Ej: 987 654 321')}
                    {field('direccion', 'Dirección',              <MapPin size={13} />,     'Calle, número, piso / dpto')}
                    {field('distrito',  'Distrito',               <MapPin size={13} />,     'Ej: Miraflores, San Isidro...')}
                    {field('referencia','Referencia de entrega',  <FileText size={13} />,   'Ej: Frente al Banco, casa azul', true)}
                  </div>

                  {/* Order summary mini */}
                  <div className="mt-6 p-4 rounded-2xl bg-gray-50 border border-gray-100">
                    <p className="text-xs font-semibold text-vilight-dark/50 mb-2">Resumen del pedido</p>
                    {cart.map((item, i) => (
                      <div key={i} className="flex justify-between text-sm text-vilight-dark/70">
                        <span>{item.product.name} ({item.flavor}) ×{item.quantity}</span>
                        <span className="font-semibold">S/ {(item.product.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                    <div className="flex justify-between text-sm font-extrabold text-vilight-dark mt-2 pt-2 border-t border-gray-200">
                      <span>Total</span>
                      <span>S/ {total.toFixed(2)}</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Footer CTA */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-gray-100 bg-white">
                {step === 'cart' && (
                  <>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm text-vilight-dark/60">Subtotal</span>
                      <span className="text-2xl font-extrabold text-vilight-dark">S/ {total.toFixed(2)}</span>
                    </div>
                    <motion.button
                      onClick={() => setStep('form')}
                      className="w-full py-4 bg-vilight-dark text-white font-bold rounded-2xl hover:bg-vilight-dark/90 transition-colors flex items-center justify-center gap-2 text-base"
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                    >
                      Continuar pedido →
                    </motion.button>
                    <p className="text-xs text-center text-vilight-dark/35 mt-3">
                      El siguiente paso coordina la entrega por WhatsApp
                    </p>
                  </>
                )}

                {step === 'form' && (
                  <motion.button
                    onClick={handleCheckout}
                    className="w-full py-4 bg-green-500 text-white font-bold rounded-2xl hover:bg-green-600 transition-colors flex items-center justify-center gap-2 text-base shadow-lg shadow-green-500/25"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                  >
                    <MessageCircle size={18} />
                    Enviar pedido por WhatsApp
                  </motion.button>
                )}
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
