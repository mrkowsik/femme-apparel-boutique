import { Link } from 'react-router-dom';
import { MapPin, Clock, Phone, Mail } from 'lucide-react';
import { BOUTIQUE_INFO } from '../data/boutique.js';
import { RevealBlock } from './MotionPrimitives.jsx';

export function VisitSection() {
  return (
    <section className="visit-section" id="visit" aria-labelledby="visit-heading">
      <div className="container visit-section__grid">
        <RevealBlock className="visit-section__info">
          <h2 className="section-head__title" id="visit-heading">
            Visit Salt Mills #32
          </h2>

          <dl className="visit-details">
            <div className="visit-details__row">
              <dt className="visit-details__dt">
                <MapPin size={18} strokeWidth={1.75} aria-hidden="true" />
                <span>Address</span>
              </dt>
              <dd className="visit-details__dd">Grace Bay, Providenciales</dd>
            </div>

            <div className="visit-details__row">
              <dt className="visit-details__dt">
                <Clock size={18} strokeWidth={1.75} aria-hidden="true" />
                <span>Hours</span>
              </dt>
              <dd className="visit-details__dd">{BOUTIQUE_INFO.hoursShort}</dd>
            </div>

            <div className="visit-details__row">
              <dt className="visit-details__dt">
                <Phone size={18} strokeWidth={1.75} aria-hidden="true" />
                <span>WhatsApp</span>
              </dt>
              <dd className="visit-details__dd">
                <a
                  href={`https://wa.me/${BOUTIQUE_INFO.whatsappDigits}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {BOUTIQUE_INFO.phoneDisplay}
                </a>
              </dd>
            </div>

            <div className="visit-details__row">
              <dt className="visit-details__dt">
                <Mail size={18} strokeWidth={1.75} aria-hidden="true" />
                <span>Email</span>
              </dt>
              <dd className="visit-details__dd">
                <a href={`mailto:${BOUTIQUE_INFO.email}`}>{BOUTIQUE_INFO.email}</a>
              </dd>
            </div>
          </dl>

          <div>
            <Link to="/contact" className="btn btn--quiet">
              Book a fitting
            </Link>
          </div>
        </RevealBlock>

        <RevealBlock className="hours-panel" delay={0.1}>
          <h3 className="hours-panel__title">Holidays</h3>
          <table className="hours-table">
            <thead>
              <tr>
                <th scope="col">Date</th>
                <th scope="col">Hours</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Dec 24</td>
                <td className="num">9:30 AM to 7:00 PM</td>
              </tr>
              <tr>
                <td>Dec 25, Jan 1</td>
                <td>Closed</td>
              </tr>
              <tr>
                <td>Dec 26</td>
                <td className="num">11:00 AM to 4:00 PM</td>
              </tr>
              <tr>
                <td>Dec 28 to 31</td>
                <td>Regular</td>
              </tr>
            </tbody>
          </table>
        </RevealBlock>
      </div>
    </section>
  );
}
