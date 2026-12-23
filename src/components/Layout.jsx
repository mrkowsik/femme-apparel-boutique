import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { motion } from 'motion/react';
import { Header } from './Header.jsx';
import { Footer } from './Footer.jsx';
import { CartDrawer } from './CartDrawer.jsx';
import { SavedDrawer } from './SavedDrawer.jsx';
import { QuickViewModal } from './QuickViewModal.jsx';
import { BOUTIQUE_EASE } from './MotionPrimitives.jsx';
import { useCart } from '../context/CartContext.jsx';

export function Layout({ quickViewProduct, onCloseQuickView }) {
  const { pathname, hash } = useLocation();
  const { addItem, bagOpen, savedOpen } = useCart();
  const lenisRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches) return undefined;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      anchors: { offset: -108 },
      allowNestedScroll: true,
      prevent: (node) =>
        Boolean(
          document.querySelector('dialog[open]') ||
            node.tagName === 'TEXTAREA' ||
            node.tagName === 'SELECT' ||
            node.closest?.('.header-search-results')
        ),
    });

    lenisRef.current = lenis;
    window.__femmeLenis = lenis;

    return () => {
      if (window.__femmeLenis === lenis) delete window.__femmeLenis;
      lenisRef.current = null;
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (bagOpen || savedOpen || quickViewProduct) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [bagOpen, savedOpen, quickViewProduct]);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        if (lenis) {
          lenis.scrollTo(target, { offset: -108 });
        } else {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        return;
      }
    }
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <Header />

      <motion.main
        id="main"
        key={pathname}
        initial={{ opacity: 0.92 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25, ease: BOUTIQUE_EASE }}
      >
        <Outlet />
      </motion.main>

      <Footer />

      <QuickViewModal
        product={quickViewProduct}
        onClose={onCloseQuickView}
        onAddToBag={addItem}
      />

      <CartDrawer />
      <SavedDrawer />
    </>
  );
}
