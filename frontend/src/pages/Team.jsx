import { team } from '../lib/data.js';

/**
 * Team page — 4 team member cards in a responsive grid with social links
 * that reveal on hover.
 */
export default function Team() {
  return (
    <>
      <div className="container-top">
        <h1 className="texty">Team</h1>
      </div>

      <section id="team" className="team">
        <div className="container" data-aos="fade-up">
          <div className="section-title">
            <h2>Team</h2>
            <p>Check our Team</p>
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
    </>
  );
}
