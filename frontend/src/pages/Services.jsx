import { Link } from 'react-router-dom';
import { services } from '../lib/data.js';

/**
 * Services listing page — 6 service cards in a responsive grid.
 */
export default function Services() {
  return (
    <>
      <div className="container-top">
        <h1 className="texty">Services</h1>
      </div>

      <section id="services" className="services">
        <div className="container" data-aos="fade-up">
          <div className="section-title">
            <h2>Services</h2>
            <p>Check Our Services</p>
          </div>

          <div className="row">
            {services.map((s, i) => (
              <div
                className={`col-lg-4 col-md-6 d-flex align-items-stretch ${i >= 3 ? 'mt-4' : ''}`}
                data-aos="zoom-in"
                data-aos-delay={((i % 3) + 1) * 100}
                key={s.slug}
              >
                <div className="icon-box">
                  <div className="icon">
                    <i className={s.iconBrand ? `fa-brands ${s.icon}` : `fa-solid ${s.icon}`} />
                  </div>
                  <h4><Link to={`/services/${s.slug}`}>{s.title}</Link></h4>
                  <p>{s.short}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
