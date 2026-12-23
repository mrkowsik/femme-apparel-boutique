import { Link } from 'react-router-dom';
import { BOUTIQUE_INFO, BOUTIQUE_SCENES } from '../data/boutique.js';
import { CurtainImage, RevealBlock } from '../components/MotionPrimitives.jsx';

export function AboutPage() {
  return (
    <div className="page-shell">
      <section className="page-banner">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Our Story</span>
          </nav>

          <RevealBlock>
            <h1 className="page-banner__title">Fourteen Years of Grace Bay Glamour</h1>
            <p className="page-banner__lede">
              Regular and plus size ladies clothing at Salt Mills Plaza #32.
            </p>
          </RevealBlock>
        </div>
      </section>

      <section className="about-body-section">
        <div className="container about-grid">
          <CurtainImage>
            <figure className="scene-figure">
              <div className="scene-figure__frame">
                <img
                  className="scene-figure__img"
                  src={BOUTIQUE_SCENES.storefront.src}
                  alt={BOUTIQUE_SCENES.storefront.alt}
                  width="1080"
                  height="1349"
                />
              </div>
              <figcaption className="scene-figure__caption">
                {BOUTIQUE_SCENES.storefront.caption}
              </figcaption>
            </figure>
          </CurtainImage>

          <RevealBlock className="about-prose">
            <h2 className="section-head__title">Built for Regular and Plus Size Ladies</h2>
            <p>
              For fourteen years, Femme Apparel Boutique has served women across Providenciales and Grace Bay visitors seeking standout attire across every body type, from S to 3X.
            </p>
            <p>
              Whether dressing for black-tie pageants, church services, tropical resort dinners, or travel days, our stylists pair hand-picked silhouettes with clutches, sunglasses, and statement jewelry inside our Salt Mills Plaza showroom.
            </p>
            <p>
              Femme Apparel operates as part of the Eye For Style TCI family alongside sister storefront The Dress Shop by Femme Apparel right next door, as well as Dazzlin and Fancy Feet.
            </p>

            <div className="hero__actions">
              <Link to="/shop" className="btn">
                Shop all 70 looks
              </Link>
              <Link to="/contact" className="btn btn--quiet">
                Visit Salt Mills #32
              </Link>
            </div>
          </RevealBlock>
        </div>
      </section>

      <section className="about-scenes-section" aria-labelledby="about-scenes-heading">
        <div className="container">
          <RevealBlock className="section-head">
            <div>
              <h2 className="section-head__title" id="about-scenes-heading">
                Inside Salt Mills &amp; Grace Bay
              </h2>
              <p className="section-head__sub">
                From weekday suiting appointments to Salt Mills courtyard strolls.
              </p>
            </div>
          </RevealBlock>

          <div className="about-grid about-grid--top">
            <CurtainImage>
              <figure className="scene-figure">
                <div className="scene-figure__frame">
                  <img
                    className="scene-figure__img"
                    src={BOUTIQUE_SCENES.interior.src}
                    alt={BOUTIQUE_SCENES.interior.alt}
                    width="1080"
                    height="1349"
                    loading="lazy"
                  />
                </div>
                <figcaption className="scene-figure__caption">
                  {BOUTIQUE_SCENES.interior.caption}
                </figcaption>
              </figure>
            </CurtainImage>

            <CurtainImage delay={0.08}>
              <figure className="scene-figure">
                <div className="scene-figure__frame">
                  <img
                    className="scene-figure__img"
                    src={BOUTIQUE_SCENES.saltMillsWalk.src}
                    alt={BOUTIQUE_SCENES.saltMillsWalk.alt}
                    width="1080"
                    height="1440"
                    loading="lazy"
                  />
                </div>
                <figcaption className="scene-figure__caption">
                  {BOUTIQUE_SCENES.saltMillsWalk.caption}
                </figcaption>
              </figure>
            </CurtainImage>
          </div>
        </div>
      </section>
    </div>
  );
}
