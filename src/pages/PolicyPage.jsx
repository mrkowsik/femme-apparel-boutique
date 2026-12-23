import { Link } from 'react-router-dom';
import { POLICIES, BOUTIQUE_INFO } from '../data/boutique.js';
import { RevealBlock, StaggerGrid, StaggerItem } from '../components/MotionPrimitives.jsx';

export function PolicyPage({ policyKey }) {
  const policy = POLICIES[policyKey];
  if (!policy) return null;

  return (
    <div className="page-shell">
      <section className="page-banner">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{policy.title}</span>
          </nav>

          <RevealBlock>
            <h1 className="page-banner__title">{policy.title}</h1>
            <p className="page-banner__meta">{policy.updated}</p>
            <p className="page-banner__lede">{policy.intro}</p>
          </RevealBlock>
        </div>
      </section>

      <section className="policy-section">
        <div className="container policy-container">
          <StaggerGrid className="policy-blocks">
            {policy.sections.map((sec) => (
              <StaggerItem key={sec.heading}>
                <article className="policy-block">
                  <h2 className="policy-block__heading">{sec.heading}</h2>
                  <p className="policy-block__body">{sec.body}</p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <RevealBlock className="policy-footer-note" delay={0.08}>
            <p>
              Questions? Contact {BOUTIQUE_INFO.name} at{' '}
              <a href={`mailto:${BOUTIQUE_INFO.email}`}>{BOUTIQUE_INFO.email}</a> or WhatsApp{' '}
              <a
                href={`https://wa.me/${BOUTIQUE_INFO.whatsappDigits}`}
                target="_blank"
                rel="noreferrer"
              >
                {BOUTIQUE_INFO.phoneDisplay}
              </a>
              .
            </p>
          </RevealBlock>
        </div>
      </section>
    </div>
  );
}
