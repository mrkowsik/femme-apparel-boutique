import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { CartProvider } from './context/CartContext.jsx';
import { Layout } from './components/Layout.jsx';
import { HomePage } from './pages/HomePage.jsx';
import { ShopPage } from './pages/ShopPage.jsx';
import { ProductDetailPage } from './pages/ProductDetailPage.jsx';
import { CartPage } from './pages/CartPage.jsx';
import { SalePage } from './pages/SalePage.jsx';
import { AboutPage } from './pages/AboutPage.jsx';
import { SizeGuidePage } from './pages/SizeGuidePage.jsx';
import { FaqPage } from './pages/FaqPage.jsx';
import { ContactPage } from './pages/ContactPage.jsx';
import { PolicyPage } from './pages/PolicyPage.jsx';
import { NotFoundPage } from './pages/NotFoundPage.jsx';

export function App() {
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <CartProvider>
          <Routes>
            <Route
              element={
                <Layout
                  quickViewProduct={quickViewProduct}
                  onCloseQuickView={() => setQuickViewProduct(null)}
                />
              }
            >
              <Route index element={<HomePage onQuickView={setQuickViewProduct} />} />
              <Route path="shop" element={<ShopPage onQuickView={setQuickViewProduct} />} />
              <Route
                path="collections/:slug"
                element={<ShopPage onQuickView={setQuickViewProduct} />}
              />
              <Route
                path="product/:id"
                element={<ProductDetailPage onQuickView={setQuickViewProduct} />}
              />
              <Route path="cart" element={<CartPage onQuickView={setQuickViewProduct} />} />
              <Route path="sale" element={<SalePage onQuickView={setQuickViewProduct} />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="size-guide" element={<SizeGuidePage />} />
              <Route path="faq" element={<FaqPage />} />
              <Route path="contact" element={<ContactPage />} />
              <Route path="privacy-policy" element={<PolicyPage policyKey="privacy-policy" />} />
              <Route path="terms" element={<PolicyPage policyKey="terms" />} />
              <Route
                path="shipping-pickup"
                element={<PolicyPage policyKey="shipping-pickup" />}
              />
              <Route path="returns" element={<PolicyPage policyKey="returns" />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </CartProvider>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
