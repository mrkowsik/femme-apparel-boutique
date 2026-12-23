import { Link } from 'react-router-dom';
import { PRODUCTS } from '../data/catalog.js';
import { BOUTIQUE_INFO } from '../data/boutique.js';
import { ProductCard } from '../components/ProductCard.jsx';
import { RevealBlock, RevealRowItem } from '../components/MotionPrimitives.jsx';
import { useCart } from '../context/CartContext.jsx';

export function SalePage({ onQuickView }) {
  const { addItem } = useCart();

  const clearanceLooks = PRODUCTS.filter((p) => p.isClearance);
  const holidayLooks = PRODUCTS.filter((p) => p.promoNote === '10 Days of FEMME pick');

  return (
    <div className="page-shell">
      <section className="page-banner page-banner--blush">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Cash &amp; Carry &amp; Deals</span>
          </nav>

          <RevealBlock>
            <h1 className="page-banner__title">Cash and Carry Racks &amp; Holiday Promos</h1>
            <p className="page-banner__lede">
              $20 to $40 clearance racks and holiday looks qualifying for $65 off.
            </p>
          </RevealBlock>
        </div>
      </section>

      <section className="catalog-section" aria-labelledby="clearance-heading">
        <div className="container">
          <RevealBlock className="section-head section-head--row">
            <div>
              <h2 className="section-head__title" id="clearance-heading">
                Cash &amp; Carry Racks ($20 to $40)
              </h2>
              <p className="section-head__lede">
                Final-sale clearance markdowns available in-store at Salt Mills Plaza #32 while sizes last.
              </p>
            </div>
            <a
              href={`https://wa.me/${BOUTIQUE_INFO.whatsappDigits}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn--quiet"
            >
              Ask on WhatsApp
            </a>
          </RevealBlock>

          <div className="product-grid product-grid--four">
            {clearanceLooks.map((item, idx) => (
              <RevealRowItem key={item.id} index={idx} columns={4}>
                <ProductCard
                  item={item}
                  quickSize="M"
                  onQuickView={onQuickView}
                  onQuickAdd={addItem}
                />
              </RevealRowItem>
            ))}
          </div>
        </div>
      </section>

      <section className="story-section" aria-labelledby="holiday-sale-heading">
        <div className="container">
          <RevealBlock className="section-head section-head--row">
            <div>
              <h2 className="section-head__title" id="holiday-sale-heading">
                Spend More, Save More Holiday Edit
              </h2>
              <p className="section-head__lede">
                Save $20 at $150, $40 at $250, or $65 at $350+ automatically in your bag (excludes clearance).
              </p>
            </div>
            <Link to="/collections/holiday-edit" className="btn btn--quiet">
              Open Holiday Edit
            </Link>
          </RevealBlock>

          <div className="product-grid product-grid--four">
            {holidayLooks.slice(0, 8).map((item, idx) => (
              <RevealRowItem key={item.id} index={idx} columns={4}>
                <ProductCard
                  item={item}
                  quickSize="M"
                  onQuickView={onQuickView}
                  onQuickAdd={addItem}
                />
              </RevealRowItem>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
