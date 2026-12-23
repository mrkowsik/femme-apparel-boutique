import { Link } from 'react-router-dom';
import { BOUTIQUE_INFO } from '../data/boutique.js';
import { RevealBlock } from './MotionPrimitives.jsx';

export function BoutiqueStory() {
  return (
    <section className="story-section" id="boutique" aria-labelledby="story-heading">
      <div className="container story-section__inner">
        <RevealBlock className="story-section__mark">
          <div className="story-section__numeral" aria-hidden="true">
            14
          </div>
        </RevealBlock>

        <RevealBlock className="story-section__copy" delay={0.06}>
          <h2 className="section-head__title" id="story-heading">
            14 years in Grace Bay
          </h2>
          <p className="story-section__body">
            Under {BOUTIQUE_INFO.sisterBrands[0]}, beside The Dress Shop, {BOUTIQUE_INFO.sisterBrands[2]}, and {BOUTIQUE_INFO.sisterBrands[3]}.
          </p>
        </RevealBlock>

        <RevealBlock className="story-section__actions" delay={0.1}>
          <Link to="/about" className="btn btn--quiet">
            Our story
          </Link>
          <Link to="/size-guide" className="btn btn--quiet">
            Size guide
          </Link>
        </RevealBlock>
      </div>
    </section>
  );
}
