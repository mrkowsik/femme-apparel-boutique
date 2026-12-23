import { MapPin, MessageCircle, Ruler, ShoppingBag, Sparkles, Tag } from 'lucide-react';

const MARQUEE_ITEMS = [
  { icon: Ruler, text: 'Regular & Plus Sizes (S to 3X)' },
  { icon: Sparkles, text: '14 Years in Grace Bay Glamour' },
  { icon: Tag, text: 'Weekly $20 Cash & Carry Racks' },
  { icon: ShoppingBag, text: 'Save Up To $65 on Holiday Edit' },
  { icon: MapPin, text: 'Salt Mills Plaza Unit #32 Pickup' },
  { icon: MessageCircle, text: 'WhatsApp Stylist Concierge (649) 245-3378' },
];

export function HeroMarquee() {
  return (
    <section className="marquee-band" aria-label="Boutique highlights">
      <div className="marquee-viewport">
        <div className="marquee-track">
          <div className="marquee-group">
            {MARQUEE_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <span className="marquee-item" key={`m1-${idx}`}>
                  <Icon size={16} strokeWidth={1.75} className="marquee-item__icon" aria-hidden="true" />
                  <span>{item.text}</span>
                </span>
              );
            })}
          </div>
          <div className="marquee-group" aria-hidden="true">
            {MARQUEE_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <span className="marquee-item" key={`m2-${idx}`}>
                  <Icon size={16} strokeWidth={1.75} className="marquee-item__icon" aria-hidden="true" />
                  <span>{item.text}</span>
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
