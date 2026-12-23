import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="page-banner">
      <div className="container">
        <h1 className="page-banner__title">Page not found</h1>
        <p className="page-banner__lede">
          Return to the Femme Apparel Boutique storefront or shop all 70 looks.
        </p>
        <div className="hero__actions">
          <Link to="/shop" className="btn">
            Shop all 70 looks
          </Link>
          <Link to="/" className="btn btn--quiet">
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}
