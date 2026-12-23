import { PackageCheck, Truck, CreditCard, Headset } from 'lucide-react';
import { StaggerGrid, StaggerItem } from './MotionPrimitives.jsx';

const ASSURANCE_ITEMS = [
  {
    id: 'exchanges',
    title: 'Easy Exchanges',
    description:
      'Enjoy simple in-store size exchanges and store credit on eligible full-price boutique looks.',
    Icon: PackageCheck,
  },
  {
    id: 'pickup',
    title: 'Grace Bay Pickup',
    description:
      'Free pickup at Salt Mills Plaza #32 with local courier options across Providenciales.',
    Icon: Truck,
  },
  {
    id: 'ordering',
    title: 'Secure Ordering',
    description:
      'Verified USD pricing and confirmed boutique stock via WhatsApp before any payment.',
    Icon: CreditCard,
  },
  {
    id: 'support',
    title: 'Boutique Support',
    description:
      'Friendly fit and styling help is just a message away on WhatsApp, Mon to Sat.',
    Icon: Headset,
  },
];

export function ServiceAssurance() {
  return (
    <section
      className="assurance-section"
      aria-labelledby="assurance-heading"
    >
      <div className="container">
        <h2 id="assurance-heading" className="visually-hidden">
          Boutique service promises
        </h2>
        <StaggerGrid className="assurance-grid">
          {ASSURANCE_ITEMS.map(({ id, title, description, Icon }) => (
            <StaggerItem className="assurance-item" key={id}>
              <Icon
                className="assurance-item__icon"
                size={26}
                strokeWidth={1.4}
                aria-hidden="true"
              />
              <h3 className="assurance-item__title">{title}</h3>
              <p className="assurance-item__copy">{description}</p>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
