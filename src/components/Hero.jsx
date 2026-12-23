import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { BOUTIQUE_EASE } from './MotionPrimitives.jsx';

const HERO_SLIDES = [
  {
    id: 'slide-tailoring',
    src: '/images/boutique/hero-slide-1.jpg',
    mobileSrc: '/images/boutique/DfngVuzE9za.jpg',
    alt: 'Model wearing sage olive belted vest and wide trouser set on bouclé sofa in boutique showroom',
    title: 'Chic Layers, Grace Bay Style',
    subtitle: 'Effortless fashion for regular and plus sizes every day.',
    ctaLabel: 'Discover Your Look',
    ctaTo: '/shop',
  },
  {
    id: 'slide-evening',
    src: '/images/boutique/hero-slide-2.jpg',
    mobileSrc: '/images/products/Df5NSo0E6bG.jpg',
    alt: 'Two women at twilight bar in black and burgundy gold-button tailored satin sets',
    title: 'Evening Satin, Effortless Poise',
    subtitle: 'Coordinated boutique silhouettes made for Providenciales nights.',
    ctaLabel: 'Shop Matching Sets',
    ctaTo: '/collections/matching-sets',
  },
  {
    id: 'slide-sparkle',
    src: '/images/boutique/hero-slide-3.jpg',
    mobileSrc: '/images/products/Dg8Xte9j6JY.jpg',
    alt: 'Model in mirror wearing black crystal-embellished halter mini dress with gold bangles',
    title: 'Crystal Sparkle, After Dark',
    subtitle: 'Statement minis and couture pieces from sizes S to 3X.',
    ctaLabel: 'Explore Cocktail Edits',
    ctaTo: '/collections/cocktail-mini',
  },
];

export function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = HERO_SLIDES[activeSlide] || HERO_SLIDES[0];

  const handleStep = (dir) => {
    setPaused(true);
    setActiveSlide((prev) => (prev + dir + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  return (
    <section
      className="hero hero--photo-slider"
      aria-labelledby="hero-heading"
      aria-roledescription="carousel"
      aria-label="Featured boutique lookbook campaigns"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="hero-slider__media">
        <AnimatePresence mode="wait">
          <motion.picture
            key={current.id}
            className="hero-slider__picture"
            initial={{ opacity: 0.45 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.45 }}
            transition={{ duration: 0.35, ease: BOUTIQUE_EASE }}
          >
            <source media="(max-width: 48rem)" srcSet={current.mobileSrc} />
            <img
              src={current.src}
              alt={current.alt}
              width="1920"
              height="880"
              decoding="sync"
              className="hero-slider__img"
            />
          </motion.picture>
        </AnimatePresence>
      </div>

      <div className="hero-slider__overlay">
        <div className="container hero-slider__container">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${current.id}-copy`}
              className="hero-slider__copy"
              initial={{ opacity: 0.25, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0.2, y: -8 }}
              transition={{ duration: 0.3, ease: BOUTIQUE_EASE }}
            >
              <h1 className="hero-slider__title" id="hero-heading">
                {current.title}
              </h1>
              <p className="hero-slider__lede">{current.subtitle}</p>
              <div className="hero-slider__actions">
                <Link to={current.ctaTo} className="btn hero-slider__cta">
                  <span>{current.ctaLabel}</span>
                  <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="hero-slider__nav" aria-label="Hero slide controls">
          <button
            type="button"
            className="hero-slider__arrow"
            aria-label="Previous hero look"
            onClick={() => handleStep(-1)}
          >
            <ChevronLeft size={18} strokeWidth={1.75} aria-hidden="true" />
          </button>

          <div className="hero-slider__dots" role="tablist" aria-label="Choose hero slide">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={idx === activeSlide}
                aria-label={`Show slide ${idx + 1}: ${slide.title}`}
                className={
                  idx === activeSlide
                    ? 'hero-slider__dot is-active'
                    : 'hero-slider__dot'
                }
                onClick={() => {
                  setPaused(true);
                  setActiveSlide(idx);
                }}
              >
                <span className="hero-slider__dot-mark" />
              </button>
            ))}
          </div>

          <button
            type="button"
            className="hero-slider__arrow"
            aria-label="Next hero look"
            onClick={() => handleStep(1)}
          >
            <ChevronRight size={18} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
