import { useState, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import CartDrawer from './components/CartDrawer';
import WhatsAppButton from './components/WhatsAppButton';
import Hero from './sections/Hero';
import FlavorShowcase from './sections/FlavorShowcase';
import Benefits from './sections/Benefits';
import Ingredients from './sections/Ingredients';
import Testimonials from './sections/Testimonials';
import Shop from './sections/Shop';
import FAQ from './sections/FAQ';
import Footer from './sections/Footer';
import { CartItem } from './types';

function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const handleAddToCart = useCallback((item: CartItem) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (i) => i.product.id === item.product.id && i.flavor === item.flavor
      );
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + item.quantity,
        };
        return updated;
      }
      return [...prev, item];
    });
  }, []);

  const handleUpdateQuantity = useCallback((index: number, delta: number) => {
    setCart((prev) => {
      const updated = [...prev];
      const newQuantity = updated[index].quantity + delta;
      if (newQuantity <= 0) {
        updated.splice(index, 1);
      } else {
        updated[index] = { ...updated[index], quantity: newQuantity };
      }
      return updated;
    });
  }, []);

  const handleRemove = useCallback((index: number) => {
    setCart((prev) => {
      const updated = [...prev];
      updated.splice(index, 1);
      return updated;
    });
  }, []);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-vilight-bg">
        <Navbar cartCount={cartCount} onCartOpen={() => setCartOpen(true)} />
        <CartDrawer
          isOpen={cartOpen}
          onClose={() => setCartOpen(false)}
          cart={cart}
          onUpdateQuantity={handleUpdateQuantity}
          onRemove={handleRemove}
        />
        <WhatsAppButton />
        <main>
          <Hero />
          <FlavorShowcase />
          <Benefits />
          <Ingredients />
          <Testimonials />
          <Shop
            cart={cart}
            onAddToCart={handleAddToCart}
            onCartOpen={() => setCartOpen(true)}
          />
          <FAQ />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
