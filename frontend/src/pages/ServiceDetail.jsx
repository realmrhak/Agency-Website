import { Link, useParams } from 'react-router-dom';
import { services } from '../lib/data.js';
import NotFound from './NotFound.jsx';

/**
 * Service detail page — handles all 6 service slugs via /services/:slug.
 * Layout:
 *  - Hero banner with the service title
 *  - For services with `sections` (web/app/game/software/seo): alternating
 *    image+text rows.
 *  - For customer-services: a grid of offerings (Outbound Calls, Email
 *    Support, Live Chat, etc.).
 *  - CTA at the bottom.
 */
export default function ServiceDetail() {
  const { slug } = useParams();
  const service = services.find((s) => s.slug === slug);

  if (!service) return <NotFound />;

  return (
    <>
      <div className="container-top">
        <h1 className="texty">{service.title}</h1>
      </div>

      <main id="main">
        {/* Sections layout (web/app/game/software/seo) */}
        {service.sections && service.sections.map((section, idx) => (
          <section id={`section-${idx}`} className="about" key={idx}>
            <div className="container" data-aos="fade-up">
              {idx === 0 && (
                <div className="section-title">
                  <h2>{service.title}</h2>
                  <p>{service.title} Services</p>
                </div>
              )}

              <div className="row">
                {/* Image */}
                <div
                  className={`col-lg-6 ${idx % 2 === 0 ? 'order-1 order-lg-2' : 'order-2 order-lg-1'}`}
                  data-aos={idx % 2 === 0 ? 'fade-left' : 'fade-right'}
                  data-aos-delay="100"
                >
                  <img
                    src={section.image}
                    className="img-fluid"
                    alt={`${service.title} — section ${idx + 1}`}
                    loading="lazy"
                  />
                </div>
                {/* Text */}
                <div
                  className={`col-lg-6 pt-4 pt-lg-0 content ${idx % 2 === 0 ? 'order-2 order-lg-1' : 'order-1 order-lg-2'}`}
                  data-aos={idx % 2 === 0 ? 'fade-right' : 'fade-left'}
                  data-aos-delay="100"
                >
                  <h3 style={{ fontWeight: 700, color: '#2a2a2a' }}>{section.title}</h3>
                  <p className="fst-italic">{section.body}</p>
                  {section.body2 && <p>{section.body2}</p>}
                </div>
              </div>
            </div>
          </section>
        ))}

        {/* Customer services: offerings grid */}
        {service.offerings && (
          <section id="services" className="services" style={{ background: '#f7f7f7' }}>
            <div className="container" data-aos="fade-up">
              <div className="section-title">
                <h2>Services</h2>
                <p>Check Our Services</p>
              </div>

              <div className="row">
                {service.offerings.map((o, i) => (
                  <div
                    className={`col-lg-4 col-md-6 d-flex align-items-stretch ${i >= 3 ? 'mt-4' : ''}`}
                    data-aos="zoom-in"
                    data-aos-delay={((i % 3) + 1) * 100}
                    key={o.title}
                  >
                    <div className="icon-box">
                      <div className="icon">
                        <i className={o.brand ? `fa-brands ${o.icon}` : `fa-solid ${o.icon}`} />
                      </div>
                      <h4><Link to="/contact">{o.title}</Link></h4>
                      <p>{o.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="about" style={{ background: '#fff', textAlign: 'center' }}>
          <div className="container" data-aos="fade-up">
            <h3 style={{ color: '#2a2a2a' }}>Interested in our {service.title.toLowerCase()}?</h3>
            <p style={{ color: '#666', maxWidth: 600, margin: '0 auto 20px' }}>
              Let&apos;s talk. Share your requirements and we&apos;ll prepare a tailored proposal within 1-2 business days.
            </p>
            <Link
              to="/contact"
              style={{
                display: 'inline-block',
                background: '#ffc451',
                color: '#151515',
                fontWeight: 600,
                padding: '12px 32px',
                borderRadius: 4,
                textDecoration: 'none',
              }}
            >
              Contact Us
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
