import { Link } from 'react-router-dom';
import { FAQ_ITEMS, BOUTIQUE_INFO } from '../data/boutique.js';
import { RevealBlock, StaggerGrid, StaggerItem } from '../components/MotionPrimitives.jsx';

export function FaqPage() {
  return (
    <div className="page-shell">
      <section className="page-banner">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">FAQ</span>
          </nav>

          <RevealBlock>
            <h1 className="page-banner__title">Boutique Frequently Asked Questions</h1>
            <p className="page-banner__lede">
              Sizing, Cash &amp; Carry racks, pickup, and WhatsApp holds.
            </p>
          </RevealBlock>
        </div>
      </section>

      <section className="policy-section">
        <div className="container policy-container">
          <StaggerGrid className="pdp-accordions">
            {FAQ_ITEMS.map((item, idx) => (
              <StaggerItem key={item.q}>
                <details className="pdp-acc" open={idx === 0}>
                  <summary className="pdp-acc__sum">{item.q}</summary>
                  <p className="pdp-acc__body">{item.a}</p>
                </details>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <RevealBlock className="policy-cta" delay={0.08}>
            <a
              href={`https://wa.me/${BOUTIQUE_INFO.whatsappDigits}`}
              target="_blank"
              rel="noreferrer"
              className="btn"
            >
              Ask on WhatsApp
            </a>
          </RevealBlock>
        </div>
      </section>
    </div>
  );
}
