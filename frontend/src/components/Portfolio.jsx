import { useState } from 'react';
import { portfolioItems } from '../lib/data.js';

/**
 * Filter values match the `filter` field on each portfolioItem.
 *   'app'  → App items
 *   'web'  → Web items
 *   'card' → Game items (kept as 'card' to match the original template's class name)
 */
const FILTERS = [
  { label: 'All', value: 'all' },
  { label: 'App', value: 'app' },
  { label: 'Game', value: 'card' },
  { label: 'Web', value: 'web' },
];

/**
 * Portfolio grid with client-side filtering.
 * Replaces the original Isotope.js implementation with a much lighter
 * React state approach.
 */
export default function Portfolio() {
  const [filter, setFilter] = useState('all');

  const visible = portfolioItems.filter((item) => {
    if (filter === 'all') return true;
    return item.filter === filter;
  });

  return (
    <section id="portfolio" className="portfolio">
      <div className="container">
        <div className="section-title">
          <h2>Portfolio</h2>
          <p>Check our Portfolio</p>
        </div>

        <div className="row">
          <div className="col-lg-12 d-flex justify-content-center">
            <ul id="portfolio-flters">
              {FILTERS.map((f) => (
                <li
                  key={f.value}
                  data-filter={f.value}
                  className={filter === f.value ? 'filter-active' : ''}
                  onClick={() => setFilter(f.value)}
                  style={{ listStyle: 'none' }}
                >
                  {f.label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="row portfolio-container">
          {visible.map((item, i) => (
            <div
              className="col-lg-4 col-md-6 portfolio-item"
              data-aos="fade-up"
              data-aos-delay={((i % 3) + 1) * 100}
              key={`${item.title}-${i}`}
            >
              <div className="portfolio-wrap">
                <img src={item.image} className="img-fluid" alt={`${item.title} — ${item.category} project by MJ Programmers`} loading="lazy" />
                <div className="portfolio-info">
                  <h4>{item.title}</h4>
                  <p>{item.category}</p>
                  <div className="portfolio-links">
                    <a href={item.image} className="portfolio-lightbox" title={item.title} aria-label={`View ${item.title} larger`}>
                      <i className="bx bx-plus" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
