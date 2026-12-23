import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { RevealBlock } from './MotionPrimitives.jsx';

const TOP_TICKER_ITEMS = [
  '10 Days of FEMME — Save up to $65 on Holiday Looks',
  'Weekly $20 Cash & Carry Racks in Grace Bay',
  'Unique Clothing for Regular & Plus Sizes (S to 3X)',
];

const BOTTOM_TICKER_ITEMS = [
  'Holiday Edit Tiers — Save $25 at $175, $45 at $275, $65 at $350',
  'Salt Mills Plaza Unit #32 Pickup & Island Inquiry',
  'Order Inquiry Direct on WhatsApp (649) 245-3378',
];

// December 31, 2026 Holiday Edit finale; rolls into a 7-day cycle afterwards so countdown stays active
const HOLIDAY_END_MS = new Date('2026-12-31T23:59:59').getTime();

function computeTimeRemaining() {
  const now = Date.now();
  let diff = HOLIDAY_END_MS - now;
  if (diff <= 0) {
    const cycleMs = 7 * 24 * 60 * 60 * 1000;
    diff = cycleMs - (Math.abs(diff) % cycleMs);
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const sec = Math.floor((diff / 1000) % 60);
  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    mins: String(mins).padStart(2, '0'),
    sec: String(sec).padStart(2, '0'),
  };
}

function OfferTicker({ items, reverse = false }) {
  return (
    <div className="offer-ticker" aria-hidden="true">
      <div className={`offer-ticker__track${reverse ? ' is-reverse' : ''}`}>
        {[0, 1].map((dupIdx) => (
          <div className="offer-ticker__group" key={dupIdx}>
            {items.map((text, idx) => (
              <span className="offer-ticker__item" key={`${dupIdx}-${idx}`}>
                <span>{text}</span>
                <span className="offer-ticker__sep" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function OfferCountdownBanner() {
  const [timeLeft, setTimeLeft] = useState(computeTimeRemaining);

  useEffect(() => {
    const timerId = window.setInterval(() => {
      setTimeLeft(computeTimeRemaining());
    }, 1000);
    return () => window.clearInterval(timerId);
  }, []);

  const units = [
    { key: 'days', value: timeLeft.days, label: 'Days' },
    { key: 'hours', value: timeLeft.hours, label: 'Hours' },
    { key: 'mins', value: timeLeft.mins, label: 'Mins' },
    { key: 'sec', value: timeLeft.sec, label: 'Sec' },
  ];

  return (
    <section
      className="offer-countdown-section"
      aria-labelledby="offer-countdown-heading"
    >
      <OfferTicker items={TOP_TICKER_ITEMS} />

      <div className="offer-banner">
        <picture className="offer-banner__picture">
          <source
            media="(max-width: 48rem)"
            srcSet="/images/products/DhGPRpNMYbt.jpg"
          />
          <img
            className="offer-banner__img"
            src="/images/boutique/offer-countdown-bg.jpg"
            alt="Chocolate sequined holiday evening gown from Femme Apparel Boutique"
            width="1920"
            height="560"
            decoding="async"
          />
        </picture>

        <div className="offer-banner__content">
          <div className="container offer-banner__grid">
            <RevealBlock className="offer-banner__lead">
              <h2 className="offer-banner__title" id="offer-countdown-heading">
                Offer Closing Soon…
              </h2>
              <Link
                to="/collections/holiday-edit"
                className="btn hero-slider__cta offer-banner__cta"
              >
                <span>View Collection</span>
                <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
              </Link>
            </RevealBlock>

            <RevealBlock className="offer-banner__timer" delay={0.04}>
              <div
                className="offer-banner__timer-inner"
                role="timer"
                aria-label={`Holiday edit ends in ${timeLeft.days} days, ${timeLeft.hours} hours, ${timeLeft.mins} minutes, ${timeLeft.sec} seconds`}
              >
                {units.map((unit, idx) => (
                  <div className="offer-timer__pair" key={unit.key}>
                    <div className="offer-timer__unit">
                      <span className="offer-timer__num">{unit.value}</span>
                      <span className="offer-timer__label">{unit.label}</span>
                    </div>
                    {idx < units.length - 1 ? (
                      <span className="offer-timer__colon" aria-hidden="true">
                        :
                      </span>
                    ) : null}
                  </div>
                ))}
              </div>
            </RevealBlock>

            <RevealBlock className="offer-banner__copy" delay={0.08}>
              <p className="offer-banner__desc">
                Shop curated evening gowns, satin co-ords, and holiday looks with up to $65 off before tiers close.
              </p>
            </RevealBlock>
          </div>
        </div>
      </div>

      <OfferTicker items={BOTTOM_TICKER_ITEMS} reverse />
    </section>
  );
}
