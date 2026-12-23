import { Link } from 'react-router-dom';
import { BOUTIQUE_INFO, SIZE_CHART } from '../data/boutique.js';
import { RevealBlock } from '../components/MotionPrimitives.jsx';

export function SizeGuidePage() {
  return (
    <div className="page-shell">
      <section className="page-banner">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Size &amp; Fit Guide</span>
          </nav>

          <RevealBlock>
            <h1 className="page-banner__title">Regular &amp; Plus Size Guide</h1>
            <p className="page-banner__lede">
              Sizing reference for S to XL and 1X to 3X boutique collections.
            </p>
          </RevealBlock>
        </div>
      </section>

      <section className="policy-section">
        <div className="container size-guide-grid">
          <RevealBlock className="hours-panel">
            <h2 className="hours-panel__title">Regular Sizes (S to XL)</h2>
            <table className="hours-table">
              <thead>
                <tr>
                  <th scope="col">Size</th>
                  <th scope="col">Bust (in)</th>
                  <th scope="col">Waist (in)</th>
                  <th scope="col">Hips (in)</th>
                </tr>
              </thead>
              <tbody>
                {SIZE_CHART.regular.map((row) => (
                  <tr key={row.size}>
                    <td>{row.size}</td>
                    <td className="num">{row.bust}</td>
                    <td className="num">{row.waist}</td>
                    <td className="num">{row.hips}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </RevealBlock>

          <RevealBlock className="hours-panel" delay={0.08}>
            <h2 className="hours-panel__title">Plus Sizes (1X to 3X)</h2>
            <table className="hours-table">
              <thead>
                <tr>
                  <th scope="col">Size</th>
                  <th scope="col">Bust (in)</th>
                  <th scope="col">Waist (in)</th>
                  <th scope="col">Hips (in)</th>
                </tr>
              </thead>
              <tbody>
                {SIZE_CHART.plus.map((row) => (
                  <tr key={row.size}>
                    <td>{row.size}</td>
                    <td className="num">{row.bust}</td>
                    <td className="num">{row.waist}</td>
                    <td className="num">{row.hips}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </RevealBlock>
        </div>
      </section>
    </div>
  );
}
