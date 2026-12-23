import { Hero } from '../components/Hero.jsx';
import { HeroMarquee } from '../components/HeroMarquee.jsx';
import { CategoryShowcase } from '../components/CategoryShowcase.jsx';
import { OccasionEdit } from '../components/OccasionEdit.jsx';
import { ProductSpotlightRail } from '../components/ProductSpotlightRail.jsx';
import { FabricColorEdit } from '../components/FabricColorEdit.jsx';
import { PromoBand } from '../components/PromoBand.jsx';
import { InstagramLookbook } from '../components/InstagramLookbook.jsx';
import { OfferCountdownBanner } from '../components/OfferCountdownBanner.jsx';
import { VisitSection } from '../components/VisitSection.jsx';
import { ServiceAssurance } from '../components/ServiceAssurance.jsx';
import { useCart } from '../context/CartContext.jsx';

export function HomePage({ onQuickView }) {
  const { addItem } = useCart();

  return (
    <>
      <Hero />
      <HeroMarquee />
      <CategoryShowcase />
      <OccasionEdit onQuickView={onQuickView} onQuickAdd={addItem} />
      <ProductSpotlightRail onQuickView={onQuickView} onQuickAdd={addItem} />
      <FabricColorEdit onQuickView={onQuickView} onQuickAdd={addItem} />
      <PromoBand />
      <InstagramLookbook />
      <OfferCountdownBanner />
      <VisitSection />
      <ServiceAssurance />
    </>
  );
}
