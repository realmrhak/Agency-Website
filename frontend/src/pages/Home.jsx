import { Link } from 'react-router-dom';
import { heroStats, services, stats, testimonials, team, courses } from '../lib/data.js';
import Portfolio from '../components/Portfolio.jsx';
import Counter from '../components/Counter.jsx';
import ContactForm from '../components/ContactForm.jsx';

/**
 * Home page — combines all major sections of the original index.html:
 * Hero, About teaser, Services grid, Courses slider, Portfolio, Counts,
 * Testimonials slider, Team grid, Contact form.
 */
export default function Home() {
  return (
    <>
      {/* Hero */}
      <section id="hero" className="d-flex align-items-center justify-content-center">
        <div className="container" data-aos="fade-up">
          <div className="row justify-content-center" data-aos="fade-up" data-aos-delay="150">
            <div className="col-xl-6 col-lg-8">
              <h1>Powerful Digital Solutions With<span> MJ.</span></h1>
              <h2>Place Where We Code Your Dreams</h2>
            </div>
          </div>

          <div className="row gy-4 mt-5 justify-content-center" data-aos="zoom-in" data-aos-delay="250">
            <div className="col-xl-2 col-md-1 col-sm-12 col-12"><div /></div>
            {heroStats.map((s, i) => (
              <div className="col-xl-2 col-md-3 col-sm-12 col-12" key={i}>
                <div className="icon-box">
                  <i className={`fa-solid ${s.icon}`} />
                  <h3>
                    <Link to={s.href}>
                      MJ <div>{s.label}</div>
                    </Link>
                  </h3>
                </div>
              </div>
            ))}
            <div className="col-xl-2 col-md-1 col-sm-12 col-12"><div /></div>
          </div>
        </div>
      </section>

      {/* About teaser */}
      <section id="about" className="about">
        <div className="container" data-aos="fade-up">
          <div className="section-title">
            <Link to="/about"><h2>About</h2></Link>
            <Link to="/about"><p>About Us</p></Link>
          </div>

          <div className="row">
            <div className="col-lg-6 order-1 order-lg-2" data-aos="fade-left" data-aos-delay="100">
              <Link to="/about">
                <img src="/images/about-main.jpg" className="img-fluid about-us-img" alt="MJ Programmers team at work" loading="lazy" />
              </Link>
            </div>
            <div className="col-lg-6 pt-4 pt-lg-0 order-2 order-lg-1 content" data-aos="fade-right" data-aos-delay="100">
              <Link to="/about">
                <h3 style={{ color: 'rgb(36, 36, 36)' }}>MJ-Programmers is a leading software development firm.</h3>
              </Link>
              <p className="fst-italic">
                Specializing in the creation of <b>Mobile Games</b>, <b>Websites,</b> and <b>Applications,</b> among other <b>Digital Solutions.</b>
                <br /><br />
                Committed to excellence, we offer a comprehensive suite of services tailored to meet the diverse needs of our clients.
                <br /><br />
                In addition to our core development expertise, we boast a dedicated Customer Care and Dispatch department, ensuring seamless support and efficient delivery of our products.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="services">
        <div className="container" data-aos="fade-up">
          <div className="section-title">
            <Link to="/services">
              <h2>Services</h2>
              <p>Check Our Services</p>
            </Link>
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

      {/* Courses slider */}
      <section id="courses" className="testimonials cta">
        <div className="container" data-aos="zoom-in">
          <div className="testimonials-slider swiper" data-aos="fade-up" data-aos-delay="100">
            <div className="swiper-wrapper">
              {courses.map((c, i) => (
                <div className="swiper-slide" key={i}>
                  <div className="testimonial-item">
                    {i === 0 ? <h1>Our Courses</h1> : <h1>{c.title}</h1>}
                    <p>
                      <i className="bx bxs-quote-alt-left quote-icon-left" />
                      {c.body}
                      <i className="bx bxs-quote-alt-right quote-icon-right" />
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="swiper-pagination" />
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <Portfolio />

      {/* Counts */}
      <section id="counts" className="counts">
        <div className="container" data-aos="fade-up">
          <div className="row no-gutters">
            <div
              className="image col-xl-5 d-flex align-items-stretch justify-content-center justify-content-lg-start"
              data-aos="fade-right"
              data-aos-delay="100"
            />
            <div
              className="col-xl-7 ps-4 ps-lg-5 pe-4 pe-lg-1 d-flex align-items-stretch"
              data-aos="fade-left"
              data-aos-delay="100"
            >
              <div className="content d-flex flex-column justify-content-center w-100">
                <h3>Our Successful Journey</h3>
                <p>
                  Our software house&apos;s successful journey is defined by transformative projects, a commitment to quality, and a track record of delivering innovative solutions that exceed client expectations.
                </p>
                <div className="row">
                  {stats.map((s, i) => (
                    <div className="col-md-6 d-md-flex align-items-md-stretch" key={i}>
                      <div className="count-box">
                        <i className={`bi ${s.icon}`} />
                        <Counter end={s.end} duration={2000 + (i % 2) * 2000} />
                        <p><strong>{s.label}</strong> {s.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials slider */}
      <section id="testimonials" className="testimonials">
        <div className="container" data-aos="zoom-in">
          <div className="testimonials-slider swiper" data-aos="fade-up" data-aos-delay="100">
            <div className="swiper-wrapper">
              {testimonials.map((t, i) => (
                <div className="swiper-slide" key={i}>
                  <div className="testimonial-item">
                    <img src={t.image} className="testimonial-img" alt={`${t.name} — ${t.role}`} loading="lazy" />
                    <h3>{t.name}</h3>
                    <h4>{t.role}</h4>
                    <p>
                      <i className="bx bxs-quote-alt-left quote-icon-left" />
                      {t.text}
                      <i className="bx bxs-quote-alt-right quote-icon-right" />
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="swiper-pagination" />
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="team">
        <div className="container" data-aos="fade-up">
          <div className="section-title">
            <Link to="/team">
              <h2>Team</h2>
              <p>Check our Team</p>
            </Link>
          </div>

          <div className="row">
            {team.map((m, i) => (
              <div className="col-lg-3 col-md-6 d-flex align-items-stretch" key={m.name}>
                <div className="member" data-aos="fade-up" data-aos-delay={(i + 1) * 100}>
                  <div className="member-img">
                    <img src={m.image} className="img-fluid" alt={`${m.name} — ${m.role} at MJ Programmers`} loading="lazy" />
                    <div className="social">
                      <a href={m.social.facebook} aria-label={`${m.name} on Facebook`} target="_blank" rel="noopener noreferrer"><i className="bi bi-facebook" /></a>
                      <a href={m.social.instagram} aria-label={`${m.name} on Instagram`} target="_blank" rel="noopener noreferrer"><i className="bi bi-instagram" /></a>
                      <a href={m.social.linkedin} aria-label={`${m.name} on LinkedIn`} target="_blank" rel="noopener noreferrer"><i className="bi bi-linkedin" /></a>
                    </div>
                  </div>
                  <div className="member-info">
                    <h4>{m.name}</h4>
                    <span>{m.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="contact">
        <div className="container" data-aos="fade-up">
          <div className="section-title">
            <Link to="/contact"><h2>Contact</h2><p>Contact Us</p></Link>
          </div>

          <div className="row mt-5">
            <div className="col-lg-4">
              <div className="info">
                <div className="address">
                  <i className="bi bi-geo-alt" />
                  <div>
                    <h4>Location:</h4>
                    <p>Lahore 54000, Pakistan</p>
                  </div>
                </div>
                <div className="email">
                  <i className="bi bi-envelope" />
                  <div>
                    <h4>Email:</h4>
                    <p>mjprogrammers@gmail.com</p>
                  </div>
                </div>
                <div className="phone">
                  <i className="bi bi-phone" />
                  <div>
                    <h4>Call:</h4>
                    <p>+92 304 9232743</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-8 mt-5 mt-lg-0">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
