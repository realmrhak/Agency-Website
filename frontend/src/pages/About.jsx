import { Link } from 'react-router-dom';
import { aboutSections } from '../lib/data.js';

/**
 * About page — three alternating image+text sections (About, What We Do,
 * Why Choose Us) followed by a CTA.
 */
export default function About() {
  return (
    <>
      <div className="container-top">
        <h1 className="texty">About Us</h1>
      </div>

      {aboutSections.map((section, idx) => (
        <section id={`about-${idx}`} className="about" key={idx}>
          <div className="container" data-aos="fade-up">
            {section.eyebrow && (
              <div className="section-title" style={{ textAlign: 'center' }}>
                <p>{section.eyebrow}</p>
              </div>
            )}

            <div className="row">
              {/* Image */}
              <div
                className={`col-lg-6 ${section.flip ? 'order-1 order-lg-2' : 'order-2 order-lg-1'}`}
                data-aos={section.flip ? 'fade-left' : 'fade-right'}
                data-aos-delay="100"
              >
                {section.image && (
                  <img
                    src={section.image}
                    className="img-fluid"
                    alt={`MJ Programmers — ${section.eyebrow || section.title}`}
                    loading="lazy"
                  />
                )}
              </div>

              {/* Text */}
              <div
                className={`col-lg-6 pt-4 pt-lg-0 content ${section.flip ? 'order-2 order-lg-1' : 'order-1 order-lg-2'}`}
                data-aos={section.flip ? 'fade-right' : 'fade-left'}
                data-aos-delay="100"
              >
                {section.title && <h3 style={{ fontWeight: 700, color: '#2a2a2a' }}>{section.title}</h3>}
                {section.body && !section.list && <p className="fst-italic">{section.body}</p>}
                {section.list && (
                  <>
                    <ol>
                      {section.list.map((item, i) => (
                        <li key={i} style={{ marginBottom: 12 }}>
                          <b>{item.label}</b> {item.body}
                        </li>
                      ))}
                    </ol>
                    <p className="fst-italic">{section.body}</p>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="about" style={{ background: '#f7f7f7', textAlign: 'center' }}>
        <div className="container" data-aos="fade-up">
          <h3 style={{ color: '#2a2a2a' }}>Ready to start your project?</h3>
          <p style={{ color: '#666', maxWidth: 600, margin: '0 auto 20px' }}>
            Tell us about your idea and our team will get back to you within 1-2 business days with a tailored proposal.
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
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
