import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, Phone, Mail, Instagram, MessageCircle } from 'lucide-react';
import { BOUTIQUE_INFO } from '../data/boutique.js';
import { RevealBlock } from '../components/MotionPrimitives.jsx';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formNotice, setFormNotice] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setFormNotice('Please enter your name, email address, and garment or fitting inquiry.');
      return;
    }
    setFormNotice(
      'Nothing was sent online: this preview form is not connected to a backend yet. Use the WhatsApp button below to send your message directly.'
    );
  };

  const prefilledWa = `https://wa.me/${BOUTIQUE_INFO.whatsappDigits}?text=${encodeURIComponent(
    `Hi Femme Apparel Boutique! Name: ${name || 'Guest'} | Note: ${message || 'Fitting or size inquiry at Salt Mills #32.'}`
  )}`;

  return (
    <div className="page-shell">
      <section className="page-banner">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Visit &amp; Contact</span>
          </nav>

          <RevealBlock>
            <h1 className="page-banner__title">Visit Salt Mills Plaza Unit #32</h1>
            <p className="page-banner__lede">
              Grace Bay fittings, WhatsApp sizing assistance, and seasonal shopping hours.
            </p>
          </RevealBlock>
        </div>
      </section>

      <section className="visit-section">
        <div className="container visit-section__grid">
          <RevealBlock className="visit-section__info">
            <h2 className="section-head__title">Store details</h2>
            <dl className="visit-details">
              <div className="visit-details__row">
                <dt className="visit-details__dt">
                  <MapPin size={18} strokeWidth={1.75} aria-hidden="true" />
                  <span>Address</span>
                </dt>
                <dd className="visit-details__dd">{BOUTIQUE_INFO.addressFull}</dd>
              </div>
              <div className="visit-details__row">
                <dt className="visit-details__dt">
                  <Clock size={18} strokeWidth={1.75} aria-hidden="true" />
                  <span>Hours</span>
                </dt>
                <dd className="visit-details__dd">{BOUTIQUE_INFO.hoursDetail}</dd>
              </div>
              <div className="visit-details__row">
                <dt className="visit-details__dt">
                  <Phone size={18} strokeWidth={1.75} aria-hidden="true" />
                  <span>WhatsApp</span>
                </dt>
                <dd className="visit-details__dd">
                  <a href={`https://wa.me/${BOUTIQUE_INFO.whatsappDigits}`} target="_blank" rel="noreferrer">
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
              <div className="visit-details__row">
                <dt className="visit-details__dt">
                  <Instagram size={18} strokeWidth={1.75} aria-hidden="true" />
                  <span>Instagram</span>
                </dt>
                <dd className="visit-details__dd">
                  <a href={BOUTIQUE_INFO.instagramUrl} target="_blank" rel="noreferrer">
                    {BOUTIQUE_INFO.handle}
                  </a>
                </dd>
              </div>
            </dl>

            <div className="hours-panel">
              <h3 className="hours-panel__title">Salt Mills holiday schedule</h3>
              <table className="hours-table">
                <thead>
                  <tr>
                    <th scope="col">Date</th>
                    <th scope="col">Hours</th>
                  </tr>
                </thead>
                <tbody>
                  {BOUTIQUE_INFO.holidaySchedule.map((row) => (
                    <tr key={row.date}>
                      <td>{row.date}</td>
                      <td className="num">{row.hours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </RevealBlock>

          <RevealBlock className="hours-panel" delay={0.08}>
            <h2 className="hours-panel__title">Send a fitting or stock inquiry</h2>
            <form className="contact-form" data-endpoint="" onSubmit={handleSubmit} noValidate>
              <label className="form-field">
                <span className="form-field__label">Your name</span>
                <input
                  className="form-field__input"
                  type="text"
                  name="name"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </label>

              <label className="form-field">
                <span className="form-field__label">Email address</span>
                <input
                  className="form-field__input"
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </label>

              <label className="form-field">
                <span className="form-field__label">Garment, size, or pickup question</span>
                <textarea
                  className="note-field__textarea"
                  name="message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Example: Crystal-Trim Fringe Halter in size L for Salt Mills pickup..."
                  required
                />
              </label>

              <p className="signup__help" aria-live="polite">
                {formNotice}
              </p>

              <div className="contact-form__actions">
                <button type="submit" className="btn">
                  Validate inquiry
                </button>
                <a
                  href={prefilledWa}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--quiet"
                >
                  <MessageCircle size={18} strokeWidth={1.75} aria-hidden="true" />
                  <span>Send on WhatsApp</span>
                </a>
              </div>
            </form>
          </RevealBlock>
        </div>
      </section>
    </div>
  );
}
