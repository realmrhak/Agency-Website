import ContactForm from '../components/ContactForm.jsx';

/**
 * Standalone Contact page — info column + ContactForm component.
 */
export default function Contact() {
  return (
    <>
      <div className="container-top">
        <h1 className="texty">Contact</h1>
      </div>

      <section id="contact" className="contact">
        <div className="container" data-aos="fade-up">
          <div className="section-title">
            <h2>Contact</h2>
            <p>Contact Us</p>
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
